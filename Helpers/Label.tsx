function Label({ children }: { children: React.ReactNode }) {
    return (
        <h2 className="mb-6 font-mono text-[0.75rem] uppercase tracking-widest text-emerald-300">
            {children}
        </h2>
    );
}

export default Label;
