const BottomDivider = ({ className }: { className: string }) => {
  return (
    <div className="absolute bottom-0 left-0 block w-full rotate-180 overflow-hidden leading-none">
      <svg aria-hidden="true"
        className="relative block h-[159px] w-[calc(100%+1.3px)] rotate-y-180"
        data-name="Layer 1"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path
          d="M1200 120L0 16.48 0 0 1200 0 1200 120z"
          className={className}
        />
      </svg>
    </div>
  );
};

export default BottomDivider;
