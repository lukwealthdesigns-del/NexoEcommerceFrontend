
import Select from '../../components/ui/Select';
import { promptDialog, confirmDialog } from '../../lib/dialog';
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../services/api';
import { button, card, ghost, input, naira, when } from '../../lib/ui';

const blank = () => ({
  title: '',
  description: '',
  rules: '',
  change_reason: '',
  starts_at: '',
  ends_at: '',
  prizes: [{ title: '1st prize', amount: 0 }],
  criteria: [{ metric_id: '', weight: 1 }],
  notification_settings: { in_app: true, email: false, audience: 'all' },
});

const local = (iso) => {
  const d = new Date(iso);
  return new Date(
    d - d.getTimezoneOffset() * 60000
  ).toISOString().slice(0, 16);
};

const run = async (action, done, then) => {
  try {
    const result = await action();

    if (done) toast.success(done);

    then?.(result);
  } catch (error) {
    toast.error(getErrorMessage(error));
  }
};

function Entries({ competition }) {
  const [data, setData] = useState(null);

  const load = useCallback(
    () =>
      run(
        () => api.get(
          `/admin/competitions/${competition.id}/entries`
        ),
        null,
        (r) => setData(r.data)
      ),
    [competition.id]
  );

  useEffect(() => {
    load();
  }, [load]);

  const manual = competition.criteria.filter(
    (c) => c.source === 'manual'
  );

  if (!data) return <p>Loading…</p>;

  return (
    <div tabIndex={0} className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left">
            <th>#</th>
            <th>Seller</th>
            <th>Score</th>
            <th>Measures</th>
            <th>Judge points</th>
            <th />
          </tr>
        </thead>

        <tbody>
          {data.standings.map((row) => (
            <tr
              key={row.entry_id}
              className="border-t dark:border-gray-700 align-top"
            >
              <td>{row.rank}</td>

              <td>
                {row.username}
                {!row.premium_active && (
                  <span className="text-red-600">
                    {' '}(premium lapsed)
                  </span>
                )}
              </td>

              <td>{row.score}</td>

              <td>
                <button type="button" className={ghost} aria-expanded={Boolean(expandedRows[row.entry_id])}
                  onClick={() => setExpandedRows((old) => ({ ...old, [row.entry_id]: !old[row.entry_id] }))}>
                  {expandedRows[row.entry_id] ? 'Hide breakdown' : `View breakdown (${(row.breakdown || []).length})`}
                </button>
                {expandedRows[row.entry_id] && <div className="mt-2 max-w-xs space-y-2 text-xs">
                  {(row.breakdown || []).map((item) => <div key={item.key} className="border-t border-gray-200 pt-2 dark:border-gray-700">
                    <strong>{item.name}: {item.points} pts</strong><p className="text-gray-500">{item.reason}</p>
                  </div>)}
                </div>}
              </td>

              <td>
                {manual.map((c) => (
                  <label key={c.key} className="block">
                    {c.name}

                    <input
                      type="number"
                      min="0"
                      className={input}
                      defaultValue={
                        row.manual_scores?.[c.key] ?? ''
                      }
                      disabled={competition.status !== 'published'}
                      onBlur={async (e) => {
                        if (e.target.value === '') return;
                        const reason = await promptDialog(`Explain why ${Number(e.target.value)} points are being awarded for ${c.name}.`);
                        if (!reason || reason.trim().length < 3) {
                          toast.error('A clear scoring reason is required.');
                          return;
                        }
                        run(
                          () => api.put(`/admin/competitions/entries/${row.entry_id}/scores`, {
                            scores: { [c.key]: Number(e.target.value) },
                            reasons: { [c.key]: reason.trim() },
                          }),
                          'Points and explanation saved',
                          load
                        );
                      }}
                    />
                  </label>
                ))}
              </td>

              <td>
                {competition.status === 'published' && (
                  <button
                    type="button"
                    className={ghost}
                    onClick={async () => {
                      const note = await promptDialog(
                        'Reason for disqualification'
                      );

                      if (note) {
                        run(
                          () =>
                            api.post(
                              `/admin/competitions/entries/${row.entry_id}/disqualify`,
                              { note }
                            ),
                          'Disqualified',
                          load
                        );
                      }
                    }}
                  >
                    Disqualify
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {data.standings.length === 0 && (
        <p className="text-gray-500">No entries yet.</p>
      )}
    </div>
  );
}

export default function AdminAwards() {
  const [list, setList] = useState([]);

  const [meta, setMeta] = useState({
    metrics: [],
    sources: {},
  });

  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const [open, setOpen] = useState(null);
  const [naturalPrompt, setNaturalPrompt] = useState('');
  const [generating, setGenerating] = useState(false);
  const [expandedRows, setExpandedRows] = useState({});

  const [metric, setMetric] = useState({
    name: '',
    source: 'manual',
    description: '',
  });

  const load = useCallback(() => {
    run(
      () => api.get('/admin/competitions'),
      null,
      (r) => setList(r.data)
    );

    run(
      () => api.get('/admin/award-metrics'),
      null,
      (r) => setMeta(r.data)
    );
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const row = (key, index, field, value) => {
    setForm((f) => ({
      ...f,
      [key]: f[key].map((x, i) =>
        i === index
          ? { ...x, [field]: value }
          : x
      ),
    }));
  };

  const save = (e) => {
    e.preventDefault();

    const body = {
      ...form,

      starts_at: new Date(form.starts_at).toISOString(),
      ends_at: new Date(form.ends_at).toISOString(),

      prizes: form.prizes.map((p, i) => ({
        rank: i + 1,
        title: p.title,
        amount: Number(p.amount),
      })),

      criteria: form.criteria.map((c) => ({
        metric_id: c.metric_id,
        weight: Number(c.weight),
      })),
    };

    run(
      () =>
        editing
          ? api.put(
              `/admin/competitions/${editing}`,
              body
            )
          : api.post(
              '/admin/competitions',
              body
            ),
      'Saved',
      () => {
        setForm(blank());
        setEditing(null);
        load();
      }
    );
  };

  const edit = (c) => {
    setEditing(c.id);

    setForm({
      title: c.title,
      description: c.description,
      rules: c.rules,
      change_reason: '',
      starts_at: local(c.starts_at),
      ends_at: local(c.ends_at),
      prizes: c.prizes,
      criteria: c.criteria.map((x) => ({
        metric_id: x.metric_id,
        weight: x.weight,
      })),
      notification_settings: c.notification_settings || { in_app: true, email: false, audience: 'all' },
    });

    window.scrollTo(0, 0);
  };

  const act = async (c, path, message, question) => {
    if (question && !(await confirmDialog(question))) {
      return;
    }

    run(
      () =>
        api.post(
          `/admin/competitions/${c.id}/${path}`
        ),
      message,
      load
    );
  };

  // Permanently delete an award.
  const deleteAward = async (c) => {
    const confirmed = await confirmDialog(
      `PERMANENTLY DELETE "${c.title}"?\n\n` +
      'This action cannot be undone. The award, its entries, ' +
      'prizes, ranking criteria, winners and payment records ' +
      'will be permanently deleted.\n\n' +
      'Are you sure you want to continue?'
    );

    if (!confirmed) return;

    run(
      () =>
        api.delete(
          `/admin/competitions/${c.id}`
        ),
      'Award permanently deleted',
      () => {
        // Remove the deleted award from the current list.
        setList((current) =>
          current.filter((item) => item.id !== c.id)
        );

        // Close its entries panel if it was open.
        if (open === c.id) {
          setOpen(null);
        }

        // Clear the form if this award was being edited.
        if (editing === c.id) {
          setEditing(null);
          setForm(blank());
        }
      }
    );
  };

  return (
    <div className="space-y-6 dark:text-gray-100">

      <h1 className="text-2xl font-bold">
        Award competitions
      </h1>

      <section className={`${card} space-y-3`}>
        <div><h2 className="font-semibold">Fixed Nexo award scoring</h2><p className="mt-1 text-sm text-gray-500">These standard activity points are fixed for consistency and transparency across every award season and the Premium carousel.</p></div>
        <div className="grid gap-3 sm:grid-cols-3">
          {[['Followers gained','2 points per new follower'],['Approved products','2 points per product approved during the season'],['Qualifying completed orders','10 points per delivered, paid order']].map(([label,description]) => <div key={label} className="rounded-xl bg-gray-50 p-3 dark:bg-gray-900"><p className="font-semibold">{label}</p><p className="mt-1 text-sm text-gray-500">{description}</p></div>)}
        </div>
        <p className="text-sm font-semibold text-amber-700 dark:text-amber-300">Active Premium members receive an additional one-time 10,000 points for the season. The bonus remains for the rest of that season if Premium later expires.</p>
      </section>

      <section className={`${card} space-y-3`}>
        <h2 className="font-semibold">Create an award from natural language</h2>
        <p className="text-sm text-gray-500">Describe the award, dates, prizes and any additional judging categories. Every season automatically applies 2 points per new follower, 2 per product approved during the season and 10 per qualifying completed order.</p>
        <textarea className={input} rows={3} value={naturalPrompt} onChange={(event) => setNaturalPrompt(event.target.value)} placeholder="Run a 30-day seller award with first, second and third prizes. Add customer service quality as an extra judging category." />
        <button type="button" className={button} disabled={generating || !naturalPrompt.trim()} onClick={async () => {
          setGenerating(true);
          try {
            const { data } = await api.post('/admin/competitions/from-prompt', { prompt: naturalPrompt });
            toast.success('Award draft created. Review its dates, prizes and scoring before publishing.');
            setForm({ title: data.title, description: data.description, rules: data.rules, change_reason: '', starts_at: local(data.starts_at), ends_at: local(data.ends_at), prizes: data.prizes, criteria: /\ball\s+(?:categories|category|measures|criteria|metrics)\b/i.test(naturalPrompt) ? [{ metric_id: '__all__', weight: data.criteria?.[0]?.weight || 1 }] : data.criteria.map((item) => ({ metric_id: item.metric_id, weight: item.weight })), notification_settings: data.notification_settings || { in_app: true, email: false, audience: 'all' } });
            setEditing(data.id); setNaturalPrompt(''); load();
          } catch (error) { toast.error(getErrorMessage(error)); }
          finally { setGenerating(false); }
        }}>{generating ? 'Creating draft…' : 'Generate award draft'}</button>
      </section>

      {/* CREATE / EDIT AWARD */}
      <form
        onSubmit={save}
        className={`${card} space-y-3`}
      >
        <h2 className="font-semibold">
          {editing ? 'Edit competition' : 'New competition'}
        </h2>

        <label className="block">
          Title

          <input
            className={input}
            required
            value={form.title}
            onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value,
              })
            }
          />
        </label>

        <label className="block">
          Description

          <textarea
            className={input}
            value={form.description}
            onChange={(e) =>
              setForm({
                ...form,
                description: e.target.value,
              })
            }
          />
        </label>

        <label className="block">
          Rules

          <textarea
            className={input}
            rows={4}
            value={form.rules}
            onChange={(e) =>
              setForm({
                ...form,
                rules: e.target.value,
              })
            }
          />
        </label>
        {editing && list.find((item) => item.id === editing)?.status === 'published' && (
          <label className="block rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm dark:border-amber-900 dark:bg-amber-950/30">
            Reason for this pre-start change (shown in the public award change history)
            <textarea className={`${input} mt-2`} rows={2} maxLength={500} value={form.change_reason || ''} onChange={(e) => setForm({ ...form, change_reason: e.target.value })} placeholder="Explain why the published award settings need to change before it starts." />
          </label>
        )}

        <div className="grid sm:grid-cols-2 gap-3">
          <label>
            Starts

            <input
              type="datetime-local"
              className={input}
              required
              value={form.starts_at}
              onChange={(e) =>
                setForm({
                  ...form,
                  starts_at: e.target.value,
                })
              }
            />
          </label>

          <label>
            Ends

            <input
              type="datetime-local"
              className={input}
              required
              value={form.ends_at}
              onChange={(e) =>
                setForm({
                  ...form,
                  ends_at: e.target.value,
                })
              }
            />
          </label>
        </div>

        {/* PRIZES */}
        <fieldset className="space-y-2">
          <legend className="font-medium">
            Prizes (top to bottom = 1st, 2nd…)
          </legend>

          {form.prizes.map((p, i) => (
            <div key={i} className="flex gap-2">
              <input
                className={input}
                aria-label={`Prize ${i + 1} name`}
                required
                value={p.title}
                onChange={(e) =>
                  row(
                    'prizes',
                    i,
                    'title',
                    e.target.value
                  )
                }
              />

              <input
                type="number"
                min="0"
                className={input}
                aria-label={`Prize ${i + 1} amount in naira`}
                value={p.amount}
                onChange={(e) =>
                  row(
                    'prizes',
                    i,
                    'amount',
                    e.target.value
                  )
                }
              />

              {form.prizes.length > 1 && (
                <button
                  type="button"
                  className={ghost}
                  onClick={() =>
                    setForm({
                      ...form,
                      prizes: form.prizes.filter(
                        (_, x) => x !== i
                      ),
                    })
                  }
                >
                  Remove
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            className={ghost}
            onClick={() =>
              setForm({
                ...form,
                prizes: [
                  ...form.prizes,
                  { title: '', amount: 0 },
                ],
              })
            }
          >
            Add prize
          </button>
        </fieldset>

        {/* RANKING CRITERIA */}
        <fieldset className="space-y-2">
          <legend className="font-medium">
            How winners are decided (points earned per unit)
          </legend>

          {form.criteria.map((c, i) => (
            <div key={i} className="flex gap-2">
              <Select
                className={input}
                aria-label="Measure"
                required
                value={c.metric_id}
                onChange={(e) => {
                  const nextMetric = e.target.value;
                  if (nextMetric === '__all__') {
                    setForm((current) => ({ ...current, criteria: [{ metric_id: '__all__', weight: c.weight || 1 }] }));
                  } else if (c.metric_id === '__all__') {
                    setForm((current) => ({ ...current, criteria: [{ metric_id: nextMetric, weight: c.weight || 1 }] }));
                  } else {
                    row('criteria', i, 'metric_id', nextMetric);
                  }
                }}
              >
                <option value="">
                  Choose a measure
                </option>
                <option value="__all__">All categories (include every available measure)</option>

                {meta.metrics.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                    {m.source === 'manual' ? ' (judged)' : ''}
                  </option>
                ))}
              </Select>

              <input
                type="number"
                min="0.1"
                step="0.1"
                className={input}
                placeholder="Points / unit"
                aria-label="Points per unit"
                value={c.weight}
                onChange={(e) =>
                  row(
                    'criteria',
                    i,
                    'weight',
                    e.target.value
                  )
                }
              />

              {form.criteria.length > 1 && (
                <button
                  type="button"
                  className={ghost}
                  onClick={() =>
                    setForm({
                      ...form,
                      criteria: form.criteria.filter(
                        (_, x) => x !== i
                      ),
                    })
                  }
                >
                  Remove
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            className={ghost}
            disabled={form.criteria.some((item) => item.metric_id === '__all__')}
            onClick={() => setForm((current) => ({ ...current, criteria: [...current.criteria, { metric_id: '', weight: 1 }] }))}
          >
            Add measure
          </button>
          {form.criteria.some((item) => item.metric_id === '__all__') && <p className="text-xs text-gray-500">All categories includes every available measure, including custom judging measures. Choose All by itself; the point rate applies to each measure.</p>}
        </fieldset>

        <div className="rounded-xl border border-gray-200 p-3 dark:border-gray-700 space-y-3">
          <h3 className="font-semibold">Award announcement</h3>
          <div className="flex flex-wrap gap-4 text-sm">
            <label className="flex items-center gap-2"><input type="checkbox" checked={form.notification_settings?.in_app ?? true} onChange={(event) => setForm((current) => ({ ...current, notification_settings: { ...(current.notification_settings || {}), in_app: event.target.checked } }))} /> In-app notification</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={form.notification_settings?.email ?? false} onChange={(event) => setForm((current) => ({ ...current, notification_settings: { ...(current.notification_settings || {}), email: event.target.checked } }))} /> Email</label>
          </div>
          <label className="block text-sm">Recipients
            <select className={input} value={form.notification_settings?.audience || 'all'} onChange={(event) => setForm((current) => ({ ...current, notification_settings: { ...(current.notification_settings || {}), audience: event.target.value } }))}>
              <option value="all">All active users</option><option value="sellers">Users with listed products</option><option value="verified_sellers">Verified sellers</option><option value="premium">Active Premium members</option>
            </select>
          </label>
        </div>

        <button className={button}>
          {editing ? 'Save changes' : 'Save draft'}
        </button>

        {editing && (
          <button
            type="button"
            className={ghost}
            onClick={() => {
              setEditing(null);
              setForm(blank());
            }}
          >
            Cancel edit
          </button>
        )}
      </form>

      {/* ADD MEASURE */}
      <form
        className={`${card} flex flex-wrap gap-2 items-end`}
        onSubmit={(e) => {
          e.preventDefault();

          run(
            () =>
              api.post(
                '/admin/award-metrics',
                metric
              ),
            'Measure added',
            () => {
              setMetric({
                name: '',
                source: 'manual',
                description: '',
              });

              load();
            }
          );
        }}
      >
        <label className="flex-1">
          New measure name

          <input
            className={input}
            required
            minLength={3}
            value={metric.name}
            onChange={(e) =>
              setMetric({
                ...metric,
                name: e.target.value,
              })
            }
          />
        </label>

        <label>
          Based on

          <Select
            className={input}
            value={metric.source}
            onChange={(e) =>
              setMetric({
                ...metric,
                source: e.target.value,
              })
            }
          >
            {Object.entries(meta.sources).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </Select>
        </label>

        <button className={button}>
          Add measure
        </button>
      </form>

      {/* AWARD LIST */}
      {list.map((c) => (
        <article
          key={c.id}
          className={`${card} space-y-2`}
        >
          <h3 className="font-semibold">
            {c.title}{' '}

            <span className="text-sm text-gray-500">
              ({c.phase}, {c.entrants} entrants)
            </span>
          </h3>

          <p className="text-sm">
            {when(c.starts_at)} to {when(c.ends_at)}
          </p>

          <div className="flex flex-wrap gap-2">

            {(c.status === 'draft' || c.phase === 'upcoming') && (
              <button
                type="button"
                className={ghost}
                onClick={() => edit(c)}
              >
                Edit
              </button>
            )}

            {c.status === 'draft' && (
              <button
                type="button"
                className={button}
                onClick={() =>
                  act(
                    c,
                    'publish',
                    'Published',
                    'Publish this competition?'
                  )
                }
              >
                Publish
              </button>
            )}

            {c.phase === 'judging' && (
              <button
                type="button"
                className={button}
                onClick={() =>
                  act(
                    c,
                    'finalize',
                    'Winners announced',
                    'Announce winners? This cannot be undone.'
                  )
                }
              >
                Announce winners
              </button>
            )}

            {!['finalized', 'cancelled'].includes(c.status) && (
              <button
                type="button"
                className={ghost}
                onClick={() =>
                  act(
                    c,
                    'cancel',
                    'Cancelled',
                    'Cancel this competition?'
                  )
                }
              >
                Cancel
              </button>
            )}

            <button
              type="button"
              className={ghost}
              onClick={() =>
                setOpen(open === c.id ? null : c.id)
              }
            >
              Entries
            </button>

            {/* DELETE AWARD */}
            <button
              type="button"
              onClick={() => deleteAward(c)}
              className="inline-flex items-center justify-center rounded-lg border border-red-300 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 dark:border-red-800 dark:bg-red-950/40 dark:text-red-400 dark:hover:bg-red-950"
            >
              Delete award
            </button>

          </div>

          {/* WINNERS */}
          {c.winners.map((w) => (
            <p key={w.id}>
              {w.rank}. {w.username}: {w.prize_title}{' '}
              {naira(w.amount)}{' '}

              {w.paid ? (
                <strong>Paid</strong>
              ) : (
                <button
                  type="button"
                  className={ghost}
                  onClick={async () => {
                    const note = await promptDialog(
                      'Payment reference'
                    );

                    if (note) {
                      run(
                        () =>
                          api.post(
                            `/admin/competitions/winners/${w.id}/paid`,
                            { note }
                          ),
                        'Recorded',
                        load
                      );
                    }
                  }}
                >
                  Mark paid
                </button>
              )}
            </p>
          ))}

          {/* ENTRIES */}
          {open === c.id && (
            <Entries competition={c} />
          )}
        </article>
      ))}

      {list.length === 0 && (
        <div className={`${card} text-center text-gray-500`}>
          No award competitions found.
        </div>
      )}
    </div>
  );
}
