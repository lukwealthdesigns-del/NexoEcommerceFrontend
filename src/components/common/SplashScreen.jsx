/* The opening screen: moving truck over sliding product photos. */
export default function SplashScreen() {
  return (
    <div className="relative min-h-screen min-h-[100dvh] flex items-center justify-center overflow-hidden bg-white">

      {/* SLIDING BACKGROUND IMAGES */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="nexo-loader-slide nexo-slide-one" />
        <div className="nexo-loader-slide nexo-slide-two" />
        <div className="nexo-loader-slide nexo-slide-three" />
        <div className="nexo-loader-slide nexo-slide-four" />
      </div>

      {/* WHITE OVERLAY */}
      <div className="absolute inset-0 bg-white/75 backdrop-blur-[2px]" />

      {/* SOFT ORANGE GLOW */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-orange-300/20 blur-[90px]" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-orange-200/20 blur-[90px]" />

      {/* MAIN LOADING CONTENT */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">

        {/* BRAND */}
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
            Nexo<span className="text-[#E8621A]">leolite</span>
          </h1>

          <p className="mt-2 text-xs sm:text-sm font-medium tracking-[0.25em] uppercase text-gray-500">
            Shop smarter. Live better.
          </p>
        </div>

        {/* ANIMATED DELIVERY TRUCK */}
        <div className="relative w-72 max-w-full h-20 mb-5 overflow-hidden">
          <div className="absolute bottom-3 left-0 right-0 h-1 bg-gray-200 rounded-full" />

          <div className="nexo-truck absolute bottom-3 flex items-center">
            <svg
              viewBox="0 0 100 55"
              className="w-24 h-14 text-[#E8621A]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Truck body */}
              <path
                d="M5 10H61V42H5V10Z"
                fill="#E8621A"
              />

              {/* Truck cabin */}
              <path
                d="M61 21H78L94 35V42H61V21Z"
                fill="#F28B45"
              />

              {/* Truck window */}
              <path
                d="M67 25H76L85 35H67V25Z"
                fill="#FFFFFF"
              />

              {/* Cargo highlights */}
              <path
                d="M12 17H54"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
              />

              <path
                d="M12 23H45"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Wheels */}
              <circle cx="25" cy="43" r="7" fill="#333333" />
              <circle cx="25" cy="43" r="3" fill="#FFFFFF" />

              <circle cx="76" cy="43" r="7" fill="#333333" />
              <circle cx="76" cy="43" r="3" fill="#FFFFFF" />
            </svg>
          </div>
        </div>

        {/* LOADING MESSAGE */}
        <p className="text-gray-900 font-bold text-base sm:text-lg">
          Preparing your shopping experience
        </p>

        <p className="mt-2 text-sm text-gray-600">
          Getting everything ready for you...
        </p>

        {/* ANIMATED PROGRESS BAR */}
        <div className="mt-7 w-52 h-2 rounded-full bg-gray-200 overflow-hidden">
          <div className="nexo-loading-progress h-full w-1/3 rounded-full bg-gradient-to-r from-[#E8621A] to-orange-300" />
        </div>

        <p className="mt-3 text-xs text-gray-500">
          Your next great find is just around the corner.
        </p>
      </div>

      {/* LOADING ANIMATIONS */}
      <style>{`
        .nexo-loader-slide {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          opacity: 0;
          transform: scale(1.08);
          animation: nexoSlideShow 24s infinite;
        }

        .nexo-slide-one {
          background-image: url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&auto=format');
          animation-delay: 0s;
        }

        .nexo-slide-two {
          background-image: url('https://images.unsplash.com/photo-1542838132-92c533004e6d?w=1920&auto=format');
          animation-delay: 6s;
        }

        .nexo-slide-three {
          background-image: url('https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1920&auto=format');
          animation-delay: 12s;
        }

        .nexo-slide-four {
          background-image: url('https://images.unsplash.com/photo-1586880244386-8b3e34c8382c?w=1920&auto=format');
          animation-delay: 18s;
        }

        @keyframes nexoSlideShow {
          0% {
            opacity: 0;
            transform: scale(1.08);
          }

          5% {
            opacity: 1;
          }

          22% {
            opacity: 1;
            transform: scale(1);
          }

          27% {
            opacity: 0;
            transform: scale(1.03);
          }

          100% {
            opacity: 0;
          }
        }

        .nexo-truck {
          animation: nexoTruckDrive 3s ease-in-out infinite;
        }

        @keyframes nexoTruckDrive {
          0% {
            transform: translateX(-110px);
          }

          45% {
            transform: translateX(75px);
          }

          55% {
            transform: translateX(75px);
          }

          100% {
            transform: translateX(290px);
          }
        }

        .nexo-loading-progress {
          animation: nexoProgress 1.8s ease-in-out infinite;
        }

        @keyframes nexoProgress {
          0% {
            transform: translateX(-120%);
          }

          100% {
            transform: translateX(350%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .nexo-loader-slide,
          .nexo-truck,
          .nexo-loading-progress {
            animation: none !important;
          }

          .nexo-slide-one {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </div>
  );
}
