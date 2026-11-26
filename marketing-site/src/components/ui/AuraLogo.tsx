import { useId } from "react";
import { cn } from "@/lib/utils";

interface AuraLogoProps {
  alt?: string;
  width?: number;
  height?: number;
  className?: string;
  imgClassName?: string;
}

const LOGO_OUTLINE_PATHS = [
  // A shape
  "M458,7L451,13L2,728L16,728L118,705L136,697L155,682L442,229L457,211L466,220L576,398L698,398L698,393L645,305Z",
  // S shape
  "M554,691L904,691L944,685L990,667L1025,643L1048,620L1071,588L1089,546L1097,498L1096,466L1089,431L1070,388L1048,358L1024,335L995,316L950,298L914,292L691,292L693,300L747,389L756,399L904,400L929,407L952,421L970,441L980,461L984,493L979,522L968,542L952,560L932,573L904,582L887,584L635,584L556,684Z",
  // Top swoosh
  "M1093,6L1091,3L785,4L754,8L730,14L702,26L675,43L654,63L644,76L630,99L623,121L622,150L625,165L634,188L641,199L642,203L645,206L648,202L655,175L663,159L673,144L691,126L701,119L720,109L733,104L758,98L781,96L789,94L896,94L939,97L987,97L1014,92L1036,81L1051,67L1077,29L1089,14Z",
  // 4-point star
  "M459,398L458,405L457,406L457,418L456,419L456,425L455,426L455,431L454,432L454,439L453,440L453,445L451,449L450,457L448,461L448,464L440,480L434,488L432,489L430,492L418,500L399,508L396,508L387,511L379,511L373,513L367,513L361,515L355,515L354,516L348,516L345,517L348,519L363,520L364,521L369,521L370,522L383,523L384,524L387,524L392,526L396,526L405,529L421,538L436,552L441,559L449,578L449,581L452,590L452,594L453,595L454,607L455,608L455,616L457,621L458,632L459,633L459,636L460,636L461,630L462,629L462,624L463,623L463,617L464,616L466,599L468,594L468,590L469,589L470,582L473,576L473,573L479,562L486,552L498,540L508,534L510,534L517,530L522,529L528,526L532,526L541,523L546,523L547,522L552,522L553,521L577,519L581,517L579,516L572,516L571,515L561,515L560,514L555,514L554,513L548,513L547,512L533,510L526,507L523,507L511,503L503,499L488,488L479,476L471,458L471,455L469,451L468,444L465,436L464,426L463,425L462,406L461,405L461,400L460,398Z",
];

export function AuraLogo({
  alt = "Aura Salon POS",
  width = 160,
  height = 56,
  className,
  imgClassName,
}: AuraLogoProps) {
  const gradId = useId();

  return (
    <span
      style={{ display: "inline-flex", height: "100%", maxHeight: `${height}px`, maxWidth: `${width}px` }}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        className
      )}
    >
      <picture>
        <source srcSet="/logo.webp" type="image/webp" />
        <img
          src="/logo.webp"
          alt={alt}
          width={width}
          height={height}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          style={{ maxWidth: `${width}px`, maxHeight: `${height}px`, width: "auto", height: "100%", aspectRatio: `${width}/${height}` }}
          className={cn("block h-full w-auto object-contain", imgClassName)}
        />
      </picture>
      <svg
        viewBox="0 0 1362 733"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#FDE68A" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
        {LOGO_OUTLINE_PATHS.map((d, idx) => (
          <g key={idx}>
            <path
              d={d}
              fill="none"
              stroke="rgba(255, 255, 255, 0.2)"
              strokeWidth={12}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={d}
              pathLength={100}
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth={22}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="aura-logo-outline-runner"
              style={{ animationDelay: `${idx * -0.55}s` }}
            />
          </g>
        ))}
      </svg>
    </span>
  );
}
