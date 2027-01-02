export const PSYCHNOTE_LOGO_SRC =
  "/assets/aistudio/file_000000000f0891f48cc2ef146c7acad3_b976bc88.png";

interface PsychNoteLogoProps {
  className?: string;
  alt?: string;
}

/**
 * Official PSYCHNOTE logo provided by the user.
 * Framed cleanly with a subtle white backing so the navy/teal emblem stays crisp in dark mode too.
 */
export function PsychNoteLogo({
  className = "h-10 w-auto",
  alt = "PSYCHNOTE",
}: PsychNoteLogoProps) {
  return (
    <img
      src={PSYCHNOTE_LOGO_SRC}
      alt={alt}
      className={`object-contain select-none ${className}`}
    />
  );
}
