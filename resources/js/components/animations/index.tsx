export type AnimationProps = {
    delay?: number;
    children: React.ReactNode;
    className?: string;
}

export function AnimY({ delay = 0, children, className = "" }: AnimationProps) {
  const d = ["", "delay-0", "delay-300", "delay-600", "delay-900", "delay-1200", "delay-1500"][delay] || "";
  return (
    <div className={`anim-y ${d} ${className}`}>
      {children}
    </div>
  );
}

export function AnimXR({ delay = 0, children, className = "" }: AnimationProps) {
  const d = ["", "delay-0", "delay-300", "delay-600", "delay-900", "delay-1200", "delay-1500"][delay] || "";
  return (
    <div className={`anim-xr ${d} ${className}`}>
      {children}
    </div>
  );
}

export function AnimXL({ delay = 0, children, className = "" }: AnimationProps) {
  const d = ["", "delay-0", "delay-300", "delay-600", "delay-900", "delay-1200", "delay-1500"][delay] || "";
  return (
    <div className={`anim-xl ${d} ${className}`}>
      {children}
    </div>
  );
}
