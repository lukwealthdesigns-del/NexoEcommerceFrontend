import { optimized } from '../../lib/media';
import { API_URL } from '../../services/api';
    
    

      
      
      

    
    
    

            
            
            

              

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Zap,
  Eye,
  TrendingUp,
  Clock,
  ChevronLeft,
  ChevronRight,
  ShoppingBag
} from 'lucide-react';
import { premiumService } from '../../services/premium';
import toast from 'react-hot-toast';
import {
  API_BASE_URL,
  PRODUCTS_PER_GROUP,
  GROUP_DURATION,
} from './AdsCarousel.parts';

const AdsCarousel = () => {
  const [ads, setAds] = useState([]);
  const [rotation, setRotation] = useState(0);
  const [groupIndex, setGroupIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [transitionKey, setTransitionKey] = useState(0);

  const dragRef = useRef({
    startX: 0,
    startRotation: 0
  });

  const movedRef = useRef(false);
  const suppressClickRef = useRef(false);
  const suppressTimerRef = useRef(null);

  useEffect(() => {
    loadAds();

    return () => {
      if (suppressTimerRef.current) {
        clearTimeout(suppressTimerRef.current);
      }
    };
  }, []);

  const loadAds = async () => {
    try {
      setLoading(true);

      const data = await premiumService.getBoostedProducts();

      let products = [];

      if (Array.isArray(data)) {
        products = data;
      } else if (Array.isArray(data?.products)) {
        products = data.products;
      } else if (Array.isArray(data?.data)) {
        products = data.data;
      }

      setAds(products);
      setGroupIndex(0);
      setRotation(0);
    } catch (error) {
      console.error('Failed to load boosted products:', error);
      toast.error('Failed to load promoted products');
    } finally {
      setLoading(false);
    }
  };

  const totalGroups = Math.ceil(ads.length / PRODUCTS_PER_GROUP);

  const displayedAds = useMemo(() => {
    const start = groupIndex * PRODUCTS_PER_GROUP;

    return ads.slice(
      start,
      start + PRODUCTS_PER_GROUP
    );
  }, [ads, groupIndex]);

  useEffect(() => {
    if (displayedAds.length <= 1 || dragging || isPaused) {
      return;
    }

    const interval = setInterval(() => {
      setRotation(previous => previous - 0.22);
    }, 30);

    return () => clearInterval(interval);
  }, [displayedAds.length, dragging, isPaused, groupIndex]);

  useEffect(() => {
    if (totalGroups <= 1 || isPaused || dragging) {
      return;
    }

    const interval = setInterval(() => {
      setGroupIndex(previous => (previous + 1) % totalGroups);
      setRotation(0);
      setTransitionKey(previous => previous + 1);
    }, GROUP_DURATION);

    return () => clearInterval(interval);
  }, [totalGroups, isPaused, dragging]);

  const getImageUrl = (images) => {
    if (!images) return null;

    let imageArray = images;

    if (typeof images === 'string') {
      try {
        imageArray = JSON.parse(images);
      } catch {
        imageArray = images;
      }
    }

    let imagePath = Array.isArray(imageArray)
      ? imageArray[0]
      : imageArray;

    if (typeof imagePath === 'object' && imagePath !== null) {
      imagePath =
        imagePath.url ||
        imagePath.image_url ||
        imagePath.path;
    }

    if (!imagePath || typeof imagePath !== 'string') {
      return null;
    }

    if (/^https?:\/\//i.test(imagePath)) {
      return imagePath;
    }

    if (imagePath.startsWith('/uploads')) {
      return `${API_BASE_URL}${imagePath}`;
    }

    return `${API_BASE_URL}/uploads/products/${imagePath}`;
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(Number(price) || 0);
  };

  const handleAdClick = async (productId) => {
    try {
      await premiumService.trackAdClick(productId);
    } catch (error) {
      console.error('Failed to track ad click:', error);
    }
  };

  const angleStep = displayedAds.length > 0
    ? 360 / displayedAds.length
    : 0;

  const currentIndex = useMemo(() => {
    if (!displayedAds.length || !angleStep) return 0;

    const nearest = Math.round(-rotation / angleStep);

    return (
      (nearest % displayedAds.length) +
      displayedAds.length
    ) % displayedAds.length;
  }, [rotation, angleStep, displayedAds.length]);

  const currentAd = displayedAds[currentIndex];

  const handlePointerDown = (event) => {
    if (event.button !== undefined && event.button !== 0) {
      return;
    }

    dragRef.current = {
      startX: event.clientX,
      startRotation: rotation
    };

    movedRef.current = false;
    setDragging(true);
    setIsPaused(true);

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!dragging) return;

    const distance = event.clientX - dragRef.current.startX;

    if (Math.abs(distance) > 5) {
      movedRef.current = true;
    }

    setRotation(
      dragRef.current.startRotation + distance * 0.65
    );
  };

  const handlePointerUp = () => {
    if (!dragging) return;

    setDragging(false);
    setIsPaused(false);

    if (movedRef.current) {
      suppressClickRef.current = true;

      if (suppressTimerRef.current) {
        clearTimeout(suppressTimerRef.current);
      }

      suppressTimerRef.current = setTimeout(() => {
        suppressClickRef.current = false;
      }, 300);
    }
  };

  const handleClickCapture = (event) => {
    if (suppressClickRef.current) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const handlePrevious = () => {
    if (displayedAds.length > 1) {
      setRotation(previous => previous + angleStep);
    } else if (totalGroups > 1) {
      changeGroup(-1);
    }
  };

  const handleNext = () => {
    if (displayedAds.length > 1) {
      setRotation(previous => previous - angleStep);
    } else if (totalGroups > 1) {
      changeGroup(1);
    }
  };

  const changeGroup = (direction) => {
    setGroupIndex(previous => {
      return (previous + direction + totalGroups) % totalGroups;
    });

    setRotation(0);
    setTransitionKey(previous => previous + 1);
  };

  if (loading || ads.length === 0) {
    return null;
  }

  const radius = displayedAds.length <= 1
    ? 0
    : displayedAds.length === 2
      ? 90
      : 112;

  const cardWidth = 88;
  const cardHeight = 112;

  return (
    <>
      <style>{`
        .nexo-ads-section {
          width: 100%;
          margin: 20px auto 32px;
          padding: 0;
        }

        .nexo-ads-panel {
          position: relative;
          display: grid;
          grid-template-columns: 36% 64%;
          width: 100%;
          min-height: 420px;
          overflow: hidden;
          border-radius: 20px;
          background: #fff0e7;
          border: 1px solid #f5e1d5;
          box-shadow: 0 12px 32px rgba(0,0,0,0.09);
          isolation: isolate;
        }

        .nexo-ads-visual {
          position: relative;
          min-width: 0;
          min-height: 420px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          background:
            radial-gradient(
              circle at center,
              #ffffff 0%,
              #fff8f3 70%,
              #ffeadc 100%
            );
        }

        .nexo-ads-visual::after {
          content: "";
          position: absolute;
          inset: 0;
          border-right: 1px solid rgba(249,115,22,0.12);
          pointer-events: none;
        }

        .nexo-ads-sponsored {
          position: absolute;
          top: 16px;
          left: 16px;
          z-index: 15;
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 9px 14px;
          border-radius: 30px;
          color: #ffffff;
          background: #333333;
          font-size: 12px;
          font-weight: 700;
        }

        .nexo-ads-wheel-area {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 420px;
          display: flex;
          justify-content: center;
          align-items: center;
          touch-action: pan-y;
          user-select: none;
          -webkit-user-select: none;
        }

        .nexo-ads-wheel {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 0;
          height: 0;
          transform-style: preserve-3d;
          will-change: transform;
        }

        .nexo-ads-batch {
          position: absolute;
          inset: 0;
          animation: nexoAdsBatchEnter 850ms cubic-bezier(.22,.8,.25,1) both;
        }

        @keyframes nexoAdsBatchEnter {
          0% {
            opacity: 0;
            transform: translateX(65px) scale(.88);
          }

          65% {
            opacity: 1;
            transform: translateX(-7px) scale(1.015);
          }

          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        .nexo-ads-product-card {
          position: absolute;
          width: var(--card-width);
          height: var(--card-height);
          left: calc(var(--card-width) / -2);
          top: calc(var(--card-height) / -2);
          border-radius: 12px;
          overflow: hidden;
          background: #ffffff;
          border: 1px solid #f3d9ca;
          box-shadow: 0 7px 20px rgba(0,0,0,0.13);
          backface-visibility: hidden;
          transition: box-shadow 250ms ease;
        }

        .nexo-ads-product-card:hover {
          box-shadow: 0 10px 24px rgba(249,115,22,0.22);
        }

        .nexo-ads-product-card a {
          display: flex;
          flex-direction: column;
          width: 100%;
          height: 100%;
          color: #222222;
          text-decoration: none;
        }

        .nexo-ads-product-image {
          height: 68%;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 6px;
          background: #fff8f3;
          overflow: hidden;
        }

        .nexo-ads-product-image img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center;
          pointer-events: none;
          user-select: none;
          -webkit-user-drag: none;
        }

        .nexo-ads-product-label {
          height: 32%;
          width: 100%;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          border-top: 2px solid #f97316;
          background: #ffffff;
          overflow: hidden;
        }

        .nexo-ads-product-label span {
          font-size: 9px;
          font-weight: 800;
          line-height: 1.2;
          color: #333333;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          overflow-wrap: anywhere;
        }

        .nexo-ads-wheel-center {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 92px;
          height: 92px;
          border-radius: 50%;
          background: #ffffff;
          border: 2px solid #f97316;
          box-shadow: 0 5px 20px rgba(249,115,22,0.15);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          z-index: 10;
          pointer-events: none;
        }

        .nexo-ads-wheel-center strong {
          color: #252525;
          font-size: 12px;
          font-weight: 900;
        }

        .nexo-ads-wheel-center span {
          color: #f97316;
          font-size: 10px;
          margin-top: 4px;
          font-weight: 700;
        }

        .nexo-ads-drag-hint {
          position: absolute;
          bottom: 12px;
          left: 0;
          right: 0;
          text-align: center;
          color: #999999;
          font-size: 9px;
          letter-spacing: 0.7px;
          pointer-events: none;
        }

        .nexo-ads-details {
          min-width: 0;
          padding: 48px 42px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          background: linear-gradient(
            120deg,
            #fff0e7,
            #fff5f0
          );
        }

        .nexo-ads-premium-label {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #f97316;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.7px;
          text-transform: uppercase;
          margin-bottom: 16px;
        }

        .nexo-ads-details h2 {
          color: #172033;
          font-size: clamp(22px, 2.3vw, 32px);
          line-height: 1.2;
          font-weight: 900;
          margin: 0 0 14px;
          overflow-wrap: anywhere;
        }

        .nexo-ads-description {
          color: #526071;
          font-size: 15px;
          line-height: 1.65;
          margin: 0 0 20px;
          max-width: 850px;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .nexo-ads-price {
          color: #ff6633;
          font-size: clamp(26px, 2.5vw, 36px);
          line-height: 1.2;
          font-weight: 900;
          margin-bottom: 22px;
        }

        .nexo-ads-actions {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        .nexo-ads-shop-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px 25px;
          border-radius: 10px;
          color: #ffffff;
          background: #ff6633;
          text-decoration: none;
          font-size: 15px;
          font-weight: 800;
          box-shadow: 0 7px 15px rgba(249,115,22,0.18);
          transition: background 200ms ease, transform 200ms ease;
        }

        .nexo-ads-shop-button:hover {
          background: #ea580c;
          transform: translateY(-2px);
        }

        .nexo-ads-limited {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #777777;
          font-size: 11px;
        }

        .nexo-ads-views {
          position: absolute;
          top: 16px;
          right: 16px;
          z-index: 15;
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 9px 13px;
          border-radius: 30px;
          color: white;
          background: rgba(40,40,40,0.78);
          font-size: 12px;
        }

        .nexo-ads-navigation {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 20;
          width: 43px;
          height: 43px;
          border: none;
          border-radius: 50%;
          background: rgba(40,40,40,0.65);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 200ms ease, transform 200ms ease;
        }

        .nexo-ads-navigation:hover {
          background: #f97316;
          transform: translateY(-50%) scale(1.07);
        }

        .nexo-ads-navigation.previous {
          left: 12px;
        }

        .nexo-ads-navigation.next {
          right: 12px;
        }

        .nexo-ads-group-indicator {
          position: absolute;
          bottom: 31px;
          right: 16px;
          z-index: 12;
          color: #a45b32;
          background: rgba(255,255,255,.85);
          padding: 5px 9px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 700;
        }

        .nexo-ads-dots {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          margin-top: 22px;
        }

        .nexo-ads-dot {
          width: 9px;
          height: 9px;
          padding: 0;
          border: 0;
          border-radius: 20px;
          background: #e7d8cf;
          cursor: pointer;
          transition: all 250ms ease;
        }

        .nexo-ads-dot.active {
          width: 30px;
          background: #f97316;
        }

        /* Mobile: float the entire promotional card, not individual tiles. */
        @keyframes nexoAdsWholeCardFloat {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-5px);
          }
        }

        @media (max-width: 700px) {
          .nexo-ads-section {
            margin: 12px auto 24px;
            padding: 0 8px;
          }

          .nexo-ads-panel {
            display: flex;
            flex-direction: column;
            min-height: auto;
            border-radius: 20px;
            animation: nexoAdsWholeCardFloat 3.2s ease-in-out infinite;
          }

          .nexo-ads-visual {
            min-height: 285px;
            height: 285px;
            width: 100%;
          }

          .nexo-ads-wheel-area {
            min-height: 285px;
          }

          .nexo-ads-wheel-center {
            width: 76px;
            height: 76px;
          }

          .nexo-ads-wheel-center strong {
            font-size: 10px;
          }

          .nexo-ads-wheel-center span {
            font-size: 8px;
          }

          .nexo-ads-product-card {
            width: var(--mobile-card-width);
            height: var(--mobile-card-height);
            left: calc(var(--mobile-card-width) / -2);
            top: calc(var(--mobile-card-height) / -2);
            border-radius: 9px;
          }

          .nexo-ads-product-image {
            padding: 4px;
          }

          .nexo-ads-product-label {
            padding: 3px;
          }

          .nexo-ads-product-label span {
            font-size: 8px;
          }

          .nexo-ads-sponsored {
            top: 10px;
            left: 10px;
            padding: 7px 10px;
            font-size: 10px;
          }

          .nexo-ads-views {
            top: 10px;
            right: 10px;
            padding: 7px 9px;
            font-size: 10px;
          }

          .nexo-ads-details {
            padding: 22px 19px 24px;
            background: #fff6f0;
          }

          .nexo-ads-premium-label {
            font-size: 10px;
            margin-bottom: 9px;
          }

          .nexo-ads-details h2 {
            font-size: 19px;
            margin-bottom: 9px;
          }

          .nexo-ads-description {
            font-size: 12px;
            line-height: 1.5;
            margin-bottom: 12px;
            -webkit-line-clamp: 2;
          }

          .nexo-ads-price {
            font-size: 25px;
            margin-bottom: 14px;
          }

          .nexo-ads-shop-button {
            padding: 11px 19px;
            font-size: 13px;
          }

          .nexo-ads-limited {
            font-size: 10px;
          }

          .nexo-ads-navigation {
            width: 34px;
            height: 34px;
          }

          .nexo-ads-navigation.previous {
            left: 7px;
          }

          .nexo-ads-navigation.next {
            right: 7px;
          }

          .nexo-ads-drag-hint {
            bottom: 7px;
            font-size: 8px;
          }

          .nexo-ads-group-indicator {
            bottom: 23px;
            right: 9px;
            font-size: 8px;
          }

          .nexo-ads-dots {
            margin-top: 14px;
          }
        }

        @media (max-width: 380px) {
          .nexo-ads-visual {
            height: 265px;
            min-height: 265px;
          }

          .nexo-ads-wheel-area {
            min-height: 265px;
          }

          .nexo-ads-details {
            padding: 18px 15px 21px;
          }

          .nexo-ads-details h2 {
            font-size: 17px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .nexo-ads-panel {
            animation: none !important;
          }

          .nexo-ads-batch {
            animation: none !important;
          }
        }
      `}</style>

      <section className="nexo-ads-section">

        <div className="nexo-ads-panel">

          {/* LEFT: rotating group of three products */}
          <div className="nexo-ads-visual">

            <div className="nexo-ads-sponsored">
              <Zap size={14} color="#fbbf24" />
              Sponsored
            </div>

            {currentAd?.views > 0 && (
              <div className="nexo-ads-views">
                <Eye size={14} color="#60a5fa" />
                {Number(currentAd.views).toLocaleString()} views
              </div>
            )}

            <div
              className="nexo-ads-wheel-area"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onLostPointerCapture={handlePointerUp}
              onClickCapture={handleClickCapture}
              onContextMenu={event => event.preventDefault()}
              style={{
                cursor: dragging ? 'grabbing' : 'grab'
              }}
            >

              <div
                key={transitionKey}
                className="nexo-ads-batch"
              >
                <div
                  className="nexo-ads-wheel"
                  style={{
                    transform: `rotate(${rotation}deg)`
                  }}
                >
                  {displayedAds.map((ad, index) => {
                    const angle = index * angleStep;
                    const imageUrl = getImageUrl(ad.images);

                    return (
                      <div
                        key={ad.id || index}
                        className="nexo-ads-product-card"
                        style={{
                          '--card-width': `${cardWidth}px`,
                          '--card-height': `${cardHeight}px`,
                          '--mobile-card-width': '70px',
                          '--mobile-card-height': '88px',
                          transform: `
                            rotate(${angle}deg)
                            translateY(-${radius}px)
                            rotate(${-angle}deg)
                          `
                        }}
                      >
                        <Link
                          to={`/product/${ad.id}`}
                          onClick={() => handleAdClick(ad.id)}
                          draggable="false"
                        >
                          <div className="nexo-ads-product-image">
                            <img loading="lazy" decoding="async"
                              src={optimized(imageUrl ||
                                'https://via.placeholder.com/300x300?text=Product')}
                              alt={ad.title || 'Sponsored product'}
                              draggable="false"
                              onError={event => {
                                event.currentTarget.onerror = null;
                                event.currentTarget.src =
                                  'https://via.placeholder.com/300x300?text=Product';
                              }}
                            />
                          </div>

                          <div className="nexo-ads-product-label">
                            <span>
                              {ad.title || 'Sponsored Product'}
                            </span>
                          </div>
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="nexo-ads-wheel-center">
                <ShoppingBag
                  size={17}
                  color="#f97316"
                  style={{ marginBottom: 4 }}
                />
                <strong>Shop ({ads.length})</strong>
                <span>Explore</span>
              </div>

              <div className="nexo-ads-drag-hint">
                DRAG OR SWIPE TO EXPLORE
              </div>

              {totalGroups > 1 && (
                <div className="nexo-ads-group-indicator">
                  {groupIndex + 1} / {totalGroups}
                </div>
              )}

            </div>

            {displayedAds.length > 1 && (
              <>
                <button
                  type="button"
                  className="nexo-ads-navigation previous"
                  onClick={handlePrevious}
                  aria-label="Previous product"
                >
                  <ChevronLeft size={22} />
                </button>

                <button
                  type="button"
                  className="nexo-ads-navigation next"
                  onClick={handleNext}
                  aria-label="Next product"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}

          </div>

          {/* RIGHT: selected product details */}
          <div className="nexo-ads-details">

            <div className="nexo-ads-premium-label">
              <span>🔥</span>
              Premium Product
            </div>

            <h2>
              {currentAd?.title || 'Featured Product'}
            </h2>

            <p className="nexo-ads-description">
              {currentAd?.description ||
                'Discover this premium product on NexoLeolite. Shop directly from trusted sellers and enjoy a better shopping experience.'}
            </p>

            <div className="nexo-ads-price">
              {formatPrice(currentAd?.price)}
            </div>

            <div className="nexo-ads-actions">

              <Link
                to={`/product/${currentAd?.id}`}
                onClick={() => handleAdClick(currentAd?.id)}
                className="nexo-ads-shop-button"
              >
                Shop Now
                <TrendingUp size={18} />
              </Link>

              {currentAd?.premium_boost_until && (
                <div className="nexo-ads-limited">
                  <Clock size={13} />
                  Limited time
                </div>
              )}

            </div>

          </div>

        </div>

        {/* Group indicators */}
        {totalGroups > 1 && (
          <div className="nexo-ads-dots">
            {Array.from({ length: totalGroups }).map((_, index) => (
              <button
                key={index}
                type="button"
                className={`nexo-ads-dot ${
                  index === groupIndex ? 'active' : ''
                }`}
                onClick={() => {
                  setGroupIndex(index);
                  setRotation(0);
                  setTransitionKey(previous => previous + 1);
                }}
                aria-label={`Show product group ${index + 1}`}
              />
            ))}
          </div>
        )}

      </section>
    </>
  );
};

export default AdsCarousel;
