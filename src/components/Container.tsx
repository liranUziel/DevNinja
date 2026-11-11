interface ContainerProps {
  children?: React.ReactNode;
  className?: string;
}

/**
 * The page-width wrapper: centres its content, at most 1180px wide, with side
 * padding. The header, the footer and the page sections all use it, so their
 * edges line up.
 */
export function Container(props: ContainerProps) {
  return (
    <div className={`max-w-[1180px] mx-auto px-6 ${props.className ?? ''}`}>
      {props.children}
    </div>
  );
}
