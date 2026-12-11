import Image from "next/image";

const ASSET_BASE = "/figma/stats-showcase";

// Node 12022:10427 is the 1840×851 visible mask. The Figma SVG export includes
// a 244px effect bleed on every side, so the artwork is 2328×1339.2 and must
// be inset by that bleed to keep the visible mask in the exact design position.
const CUTOUT_MASK_STYLE = {
  left: "-13.8889%",
  top: "-3.7183%",
  width: "127.7778%",
  height: "45.228%",
};

const CUTOUT_ART_STYLE = {
  inset: "-28.67% -13.26%",
};

const STATS = [
  {
    value: "50K",
    label: "Active Jobs",
    icon: `${ASSET_BASE}/icon-job-search.svg`,
    iconWidth: 21.4995,
    iconHeight: 21.4998,
    iconInset: "inset-[8.33%_8.34%_8.33%_8.33%]",
    imageInset: "inset-[-3.75%]",
    nodeId: "12022:10539",
  },
  {
    value: "12K",
    label: "Companies",
    icon: `${ASSET_BASE}/icon-ranking.svg`,
    iconWidth: 21.5,
    iconHeight: 20,
    iconInset: "inset-[12.5%_10.42%_12.5%_8.33%]",
    imageInset: "inset-[-5.56%_-5.13%]",
    nodeId: "12022:10548",
  },
  {
    value: "2M",
    label: "Job Seekers",
    icon: `${ASSET_BASE}/icon-job-seeker.svg`,
    iconWidth: 22.4848,
    iconHeight: 22.4642,
    iconInset: "inset-[6.4%_6.25%_6.25%_6.32%]",
    imageInset: "inset-[-3.58%_-3.57%]",
    nodeId: "12022:10557",
  },
  {
    value: "97%",
    label: "Satisfication Rate",
    icon: `${ASSET_BASE}/icon-star.svg`,
    iconWidth: 24,
    iconHeight: 24,
    iconInset: null,
    imageInset: "inset-0",
    nodeId: "12022:10565",
  },
];

function StatIcon({ stat }) {
  return (
    <div className="relative size-5 shrink-0 overflow-clip lg:size-[1.6667cqw]">
      {stat.iconInset ? (
        <div className={`absolute ${stat.iconInset}`}>
          <div className={`absolute ${stat.imageInset}`}>
            <Image
              src={stat.icon}
              alt=""
              width={stat.iconWidth}
              height={stat.iconHeight}
              className="block h-full w-full max-w-none"
              unoptimized
            />
          </div>
        </div>
      ) : (
        <div className={`absolute ${stat.imageInset}`}>
          <Image
            src={stat.icon}
            alt=""
            width={stat.iconWidth}
            height={stat.iconHeight}
            className="block h-full w-full max-w-none"
            unoptimized
          />
        </div>
      )}
    </div>
  );
}

function BackgroundArt() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 aspect-[1440/1882] w-full"
    >
      {/* Full-width cutout gradient mask */}
      <div
        data-node-id="12022:10427"
        className="absolute mix-blend-luminosity"
        style={CUTOUT_MASK_STYLE}
      >
        <div className="absolute" style={CUTOUT_ART_STYLE}>
          <Image
            src={`${ASSET_BASE}/hero-exclude.svg`}
            alt=""
            width={2328}
            height={1339.2}
            className="block h-full w-full max-w-none"
            unoptimized
          />
        </div>
      </div>

      {/* Blurred center image */}
      <div
        data-node-id="12022:10426"
        className="absolute left-[9.0278%] top-[28.5856%] h-[38.8385%] w-[81.9444%] blur-[1px]"
      >
        <Image
          src={`${ASSET_BASE}/hero-image.png`}
          alt=""
          width={1180}
          height={731}
          sizes="(max-width: 1440px) 100vw, 1180px"
          className="h-full w-full max-w-none object-cover"
          priority
        />
      </div>

      {/* Radial gradient layers */}
      <div
        data-node-id="12022:10430"
        className="absolute left-[7.0833%] top-[43.6249%] h-[55.102%] w-[85.8333%]"
      >
        <div className="absolute inset-[-14.27%_-11.97%_35.73%_-11.97%]">
          <Image
            src={`${ASSET_BASE}/hero-gradient.svg`}
            alt=""
            width={1532}
            height={814.5}
            className="block h-full w-full max-w-none"
            unoptimized
          />
        </div>
      </div>

      <div
        data-node-id="12022:10431"
        className="absolute left-[8.0556%] top-[44.898%] h-[55.102%] w-[83.8889%]"
      >
        <Image
          src={`${ASSET_BASE}/hero-gradient-1.svg`}
          alt=""
          width={1208}
          height={1037}
          className="block h-full w-full max-w-none"
          unoptimized
        />
      </div>

      <div
        data-node-id="12022:10432"
        className="absolute left-[8.0556%] top-[44.898%] h-[55.102%] w-[83.8889%]"
      >
        <Image
          src={`${ASSET_BASE}/hero-gradient-2.svg`}
          alt=""
          width={1208}
          height={1037}
          className="block h-full w-full max-w-none"
          unoptimized
        />
      </div>

      {/* Soft blurred glow behind the stats */}
      <div
        data-node-id="12022:10433"
        className="absolute left-[-11.1806%] top-[32.5197%] h-[39.373%] w-[121.1111%] overflow-clip blur-[18px]"
      >
        <div className="absolute inset-[33.01%_15.68%_-8.15%_15.68%]">
          <Image
            src={`${ASSET_BASE}/hero-glow.svg`}
            alt=""
            width={1197.21}
            height={556.741}
            className="block h-full w-full max-w-none"
            unoptimized
          />
        </div>
      </div>
    </div>
  );
}

export default function StatsShowcase({ hero }) {
  return (
    <section
      aria-labelledby="stats-heading"
      className="relative isolate w-full overflow-hidden bg-ink text-white"
    >
      <div className="relative mx-auto w-full max-w-[1440px] [container-type:inline-size]">
        <div className="relative">
          <BackgroundArt />

          {hero ? <div className="relative z-10">{hero}</div> : null}

          <div
            className={`relative px-[4.1667cqw] pb-[4.7222cqw] ${
              hero
                ? "pt-[12cqw] md:pt-[16cqw] lg:pt-[24.8611cqw]"
                : "pt-[66.3194cqw] max-lg:pt-[48cqw] max-md:pt-[36cqw]"
            }`}
          >
            <div className="flex flex-col items-center gap-[3.3333cqw]">
              <h2
                id="stats-heading"
                data-node-id="12022:10537"
                className="w-full max-w-full text-center font-heading text-[clamp(1.5rem,2.7778cqw,2.5rem)] font-medium leading-[1.3] tracking-[-1px] text-white/70 sm:max-w-[41.6667cqw]"
              >
                Assisting over{" "}
                <span className="text-white">15,000 job seekers</span> find their dream
                positions.
              </h2>

              <ul
                data-node-id="12022:10538"
                className="grid w-full grid-cols-2 gap-3 sm:gap-[1.6667cqw] lg:grid-cols-4"
              >
                {STATS.map((stat) => (
                  <li
                    key={stat.nodeId}
                    data-node-id={stat.nodeId}
                    className="flex aspect-[312/254] min-w-0 flex-col items-start justify-between rounded-xl border border-white/10 bg-[linear-gradient(180deg,#010102_12.226%,#313131_177.27%)] p-3.5 transition duration-300 hover:-translate-y-[0.35cqw] hover:border-white/20 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:rounded-[1.1111cqw] sm:p-[1.6667cqw]"
                  >
                    <StatIcon stat={stat} />

                    <div className="flex flex-col items-start gap-1 text-white sm:gap-[1.1111cqw]">
                      <p className="font-stats text-[clamp(2rem,3.8889cqw,3.5rem)] font-semibold leading-[1.15] tracking-[-1.12px]">
                        {stat.value}
                      </p>
                      <p className="font-label text-[clamp(0.875rem,1.25cqw,1.125rem)] font-normal leading-[1.65]">
                        {stat.label}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
