interface ContainerProps {
    children?: React.ReactNode;
    className?: string;
}

export function Container(props:ContainerProps) {

    return (
        <div className={`max-w-[1180px] mx-auto px-6 ${props.className ?? ''}`}>
            {props.children}
        </div>
    );
}
