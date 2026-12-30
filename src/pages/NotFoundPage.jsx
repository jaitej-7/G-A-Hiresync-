import { Link } from "react-router-dom";
import { SEOHead } from "../components/common/SEOHead";

const NotFoundPage = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-8 bg-white text-secondary-30 overflow-hidden">
      <SEOHead
        title="Page Not Found (404) | G A Hiresync"
        description="The page you are looking for could not be found on G A Hiresync."
      />
      <style>{`
        @keyframes nf-float-left {
          0%, 100% {
            transform: translateY(0px) rotate(-8deg);
          }
          50% {
            transform: translateY(-10px) rotate(-14deg);
          }
        }
        @keyframes nf-float-right {
          0%, 100% {
            transform: translateY(0px) rotate(10deg);
          }
          50% {
            transform: translateY(-12px) rotate(16deg);
          }
        }
        @keyframes nf-box-bob {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-4px);
          }
        }
        @keyframes nf-swirl {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-7px) rotate(-12deg);
          }
        }
        @keyframes nf-sparkle {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(0.55);
            opacity: 0.35;
          }
        }
        .nf-anim-left {
          transform-origin: 100px 66px;
          animation: nf-float-left 3.4s ease-in-out infinite;
        }
        .nf-anim-right {
          transform-origin: 162px 86px;
          animation: nf-float-right 3.8s ease-in-out infinite 0.35s;
        }
        .nf-anim-box {
          transform-origin: 130px 158px;
          animation: nf-box-bob 3.6s ease-in-out infinite;
        }
        .nf-anim-swirl {
          transform-origin: 84px 104px;
          animation: nf-swirl 2.9s ease-in-out infinite 0.2s;
        }
        .nf-anim-sparkle-1 {
          transform-origin: 156px 54px;
          animation: nf-sparkle 2.2s ease-in-out infinite;
        }
        .nf-anim-sparkle-2 {
          transform-origin: 129px 92px;
          animation: nf-sparkle 2.6s ease-in-out infinite 0.8s;
        }
        @media (prefers-reduced-motion: reduce) {
          .nf-anim-left,
          .nf-anim-right,
          .nf-anim-box,
          .nf-anim-swirl,
          .nf-anim-sparkle-1,
          .nf-anim-sparkle-2 {
            animation: none;
          }
        }
      `}</style>

      <div className="w-full max-w-2xl mx-auto flex flex-col items-center text-center">
        {/* 4 [Animated Box] 4 */}
        <div className="relative flex items-center justify-center w-full mb-5 select-none">
          <span
            aria-hidden="true"
            className="text-[190px] sm:text-[260px] md:text-[320px] font-black leading-none text-slate-300/80 tracking-tighter translate-x-6 sm:translate-x-10"
          >
            4
          </span>

          <div className="relative z-10 w-[180px] h-[180px] sm:w-[230px] sm:h-[230px] md:w-[260px] md:h-[260px] -mx-4 sm:-mx-6">
            <svg
              viewBox="0 0 260 220"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
              role="img"
              aria-label="Animated open box illustration"
            >
              {/* Floating Left Patterned Card */}
              <g className="nf-anim-left">
                <rect
                  x="76"
                  y="42"
                  width="46"
                  height="46"
                  rx="4"
                  fill="#FFFFFF"
                  stroke="#0B1120"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M76 58C87 58 93 51 95 42"
                  stroke="#0B1120"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M100 88C100 75 109 67 122 67"
                  stroke="#0B1120"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx="98" cy="60" r="6.5" stroke="#0B1120" strokeWidth="2.2" />
              </g>

              {/* Floating Right Striped Card */}
              <g className="nf-anim-right">
                <rect
                  x="139"
                  y="62"
                  width="46"
                  height="46"
                  rx="4"
                  fill="#FFFFFF"
                  stroke="#0B1120"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M140 78L156 62M140 94L172 62M145 108L185 68M161 108L185 84M177 108L185 100"
                  stroke="#0B1120"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </g>

              {/* Curly Swirl */}
              <g className="nf-anim-swirl">
                <path
                  d="M76 101C82 96 90 100 87 107C84 113 78 112 79 107C80 102 89 104 93 111"
                  stroke="#0B1120"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Sparkle Top-Right */}
              <g className="nf-anim-sparkle-1">
                <path
                  d="M156 44C157 50 160 53 166 54C160 55 157 58 156 64C155 58 152 55 146 54C152 53 155 50 156 44Z"
                  fill="#FFFFFF"
                  stroke="#0B1120"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
              </g>

              {/* Small Sparkle Center */}
              <g className="nf-anim-sparkle-2">
                <path
                  d="M129 85C129.8 89 131.5 91.2 136 92C131.5 92.8 129.8 95 129 99C128.2 95 126.5 92.8 122 92C126.5 91.2 128.2 89 129 85Z"
                  fill="#FFFFFF"
                  stroke="#0B1120"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
              </g>

              {/* Isometric Open Box */}
              <g className="nf-anim-box">
                {/* Dark Inside Opening */}
                <polygon
                  points="130,104 190,130 130,156 70,130"
                  fill="#0B1120"
                  stroke="#0B1120"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                {/* Left Front Face */}
                <polygon
                  points="70,130 130,156 130,206 70,180"
                  fill="#FFFFFF"
                  stroke="#0B1120"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                {/* Right Front Face */}
                <polygon
                  points="190,130 130,156 130,206 190,180"
                  fill="#FFFFFF"
                  stroke="#0B1120"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
              </g>
            </svg>
          </div>

          <span
            aria-hidden="true"
            className="text-[190px] sm:text-[260px] md:text-[320px] font-black leading-none text-slate-300/80 tracking-tighter -translate-x-6 sm:-translate-x-10"
          >
            4
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-secondary-30 mb-2.5">
          Oops... Wrong Box!
        </h1>

        {/* Subtitle */}
        <p className="text-sm text-secondary-muted-30 leading-relaxed max-w-sm mx-auto mb-7">
          We couldn&apos;t find the page you were looking for.
          It may have been moved or doesn&apos;t exist.
        </p>

        {/* Primary Back to Home Button */}
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-[#0B1120] hover:bg-[#002266] text-white text-sm font-semibold transition-colors shadow-sm"
        >
          <span>Back to Home</span>
        </Link>
      </div>
    </section>
  );
};

export default NotFoundPage;
