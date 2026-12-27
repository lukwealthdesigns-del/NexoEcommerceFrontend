/* Data, helpers and small components used by AdminPremium. */


export const BUILT_IN_PLANS = ["basic", "standard", "pro"];

export const emptyPlan = {
  plan_key: "",
  name: "",
  price: 0,
  duration_days: 30,
  boost_multiplier: 2,
  features: [],
  is_active: true,
};

export function normalizePlans(data) {
  if (Array.isArray(data)) return data;

  if (Array.isArray(data?.plans)) {
    return data.plans;
  }

  if (data?.plans && typeof data.plans === "object") {
    return Object.entries(data.plans).map(([key, value]) => ({
      plan_key: key,
      key,
      ...value,
    }));
  }

  if (data && typeof data === "object") {
    return Object.entries(data)
      .filter(
        ([key, value]) =>
          value &&
          typeof value === "object" &&
          !Array.isArray(value)
      )
      .map(([key, value]) => ({
        plan_key: key,
        key,
        ...value,
      }));
  }

  return [];
}

export function normalizeSubscriptions(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.subscriptions)) return data.subscriptions;
  if (Array.isArray(data?.items)) return data.items;
  return [];
}

export function getPlanKey(plan) {
  return plan?.plan_key || plan?.key || plan?.plan || "";
}

export function getErrorMessage(error) {
  return (
    error?.response?.data?.detail ||
    error?.response?.data?.message ||
    error?.message ||
    "Something went wrong."
  );
}

export function formatMoney(value) {
  const amount = Number(value || 0);

  return `₦${amount.toLocaleString("en-NG", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

export function StatCard({ title, value, icon }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">
            {title}
          </p>

          <p className="mt-2 text-2xl font-bold text-gray-900">
            {value}
          </p>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
          {icon}
        </div>
      </div>
    </div>
  );
}
