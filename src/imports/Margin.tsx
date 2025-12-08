import svgPaths from "./svg-sdd2k80qd8";

function Margin() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pl-0 pr-[4px] py-0 relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Almarai:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[33.5px] text-black text-nowrap tracking-[-0.7px]">
        <p className="leading-[30px] whitespace-pre">9.8</p>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[80px]" data-name="Frame">
      <div className="absolute bottom-[9.04%] left-0 right-[82.04%] top-[8.05%]" data-name="Vector">
        <div className="absolute inset-0" style={{ "--fill-0": "rgba(22, 202, 146, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 14">
            <path clipRule="evenodd" d={svgPaths.p26e925c0} fill="var(--fill-0, #16CA92)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[8.05%_61.56%_9.04%_20.48%]" data-name="Vector">
        <div className="absolute inset-0" style={{ "--fill-0": "rgba(22, 202, 146, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 14">
            <path clipRule="evenodd" d={svgPaths.p35eb1600} fill="var(--fill-0, #16CA92)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[8.05%_41.07%_9.04%_40.97%]" data-name="Vector">
        <div className="absolute inset-0" style={{ "--fill-0": "rgba(22, 202, 146, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 14">
            <path clipRule="evenodd" d={svgPaths.p1dce8200} fill="var(--fill-0, #16CA92)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[8.05%_20.59%_9.04%_61.45%]" data-name="Vector">
        <div className="absolute inset-0" style={{ "--fill-0": "rgba(22, 202, 146, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 14">
            <path clipRule="evenodd" d={svgPaths.p31fb3100} fill="var(--fill-0, #16CA92)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[8.05%_0.11%_9.04%_81.93%]" data-name="Vector">
        <div className="absolute inset-0" style={{ "--fill-0": "rgba(22, 202, 146, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 14">
            <path clipRule="evenodd" d={svgPaths.p25c35100} fill="var(--fill-0, #16CA92)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Svg() {
  return (
    <div className="absolute content-stretch flex flex-col h-[16px] items-start justify-end left-0 overflow-clip top-[-1px] w-[80px]" data-name="SVG">
      <Frame />
    </div>
  );
}

function SvgMargin() {
  return (
    <div className="h-[15px] relative shrink-0 w-[80px]" data-name="SVG:margin">
      <Svg />
    </div>
  );
}

function Svg1() {
  return (
    <div className="absolute left-[82.42px] size-[5px] top-[6px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
        <g id="SVG">
          <path d={svgPaths.p3371b2c0} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container() {
  return (
    <div className="h-[13px] relative shrink-0 w-full" data-name="Container">
      <div className="absolute flex flex-col font-['Almarai:Bold',sans-serif] h-[13px] justify-center leading-[0] left-0 not-italic text-[9.8px] text-black top-[6.5px] translate-y-[-50%] w-[52.95px]">
        <p className="leading-[normal]">BestMoney</p>
      </div>
      <div className="absolute flex flex-col font-['Almarai:Regular',sans-serif] h-[13px] justify-center leading-[0] left-[54.18px] not-italic text-[10px] text-black top-[6.5px] translate-y-[-50%] w-[25.43px]">
        <p className="leading-[normal]">score</p>
      </div>
      <Svg1 />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start justify-end relative shrink-0" data-name="Container">
      <SvgMargin />
      <Container />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <Margin />
      <Container1 />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex items-end relative shrink-0" data-name="Container">
      <Container2 />
    </div>
  );
}

export default function Margin1() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-0 pt-[24px] px-0 relative size-full" data-name="Margin">
      <Container3 />
    </div>
  );
}