import CustomCursor from './components/cursor/CustomCursor';
import Hero from './components/sections/Hero';

export default function App() {
    return (
        <main style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
            <CustomCursor />
            <Hero />
        </main>
    );
}