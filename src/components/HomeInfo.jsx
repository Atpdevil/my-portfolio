import { Link } from "react-router-dom";

const HomeInfo = ({ title, description, action, onClose }) => {
  return (
    <div
      className="
        relative
        bg-white/85
        backdrop-blur-md
        text-slate-800
        rounded-2xl
        p-5
        w-[calc(100vw-1.5rem)] sm:w-[330px] lg:w-[300px]
        shadow-[0_8px_30px_rgba(0,0,0,0.2)]
        border border-white/70
      "
    >
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="
            absolute top-3 right-3
            w-7 h-7 rounded-full
            flex items-center justify-center
            text-slate-500 hover:text-slate-900
            hover:bg-slate-900/10
            transition text-base font-semibold
          "
        >
          ×
        </button>
      )}

      <p className="text-[22px] leading-snug font-semibold mb-1.5 text-center pr-6 font-poppins">
        {title}
      </p>

      <p className="text-[14px] text-slate-600 text-center mb-4">
        {description}
      </p>

      {action?.type === "route" && (
        <Link
          to={action.value}
          className="
            w-full py-2.5
            bg-emerald-600
            hover:bg-emerald-700
            rounded-xl
            font-semibold
            flex items-center justify-center gap-2
            text-white
            shadow-md
            transition
          "
        >
          Learn more <span className="text-lg leading-none">↠</span>
        </Link>
      )}

      {action?.type === "download" && (
        <a
          href={action.value}
          download
          className="
            w-full py-2.5
            bg-emerald-600
            hover:bg-emerald-700
            rounded-xl
            font-semibold
            flex items-center justify-center gap-2
            text-white
            shadow-md
            transition
          "
        >
          Download CV <span className="text-lg leading-none">↠</span>
        </a>
      )}
    </div>
  );
};

export default HomeInfo;
