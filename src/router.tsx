import {useState,useEffect} from 'react';
import type { ReactNode,MouseEvent  } from 'react';

export function usePath(): string {
    const [path,setPath] = useState(window.location.pathname);
    useEffect(() => {
        const onLocationChange = () => setPath(window.location.pathname);
        window.addEventListener('popstate', onLocationChange);
        return () => window.removeEventListener('popstate', onLocationChange);
    }, []);
    return path;
}

export function navigate(to: string) {
    window.history.pushState(null, '', to);
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo(0, 0);
}

interface LinkProps {
    to: string;
    className?: string;
    children: ReactNode;
    onClick?:()=>void;
}

export function Link({ to, className, children, onClick }: LinkProps) {
    const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.();
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigate(to);
    }
    return (
        <a href={to} className={className} onClick={handleClick}>
            {children}
        </a>
    );
}
