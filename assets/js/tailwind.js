    tailwind.config = {
      theme: {
        extend: {
          colors: {
            ink: '#14213D',
            inkdeep: '#0C1730',
            paper: '#F6F3EC',
            paper2: '#EEE9DC',
            amber: { DEFAULT: '#F2A93B', dark: '#D98F1E' },
            teal: { DEFAULT: '#1F8A70', dark: '#166B57' },
            coral: '#E85D4C',
            slate2: '#6B7280',
          },
          fontFamily: {
            display: ['"Space Grotesk"', 'sans-serif'],
            body: ['Inter', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          },
          boxShadow: {
            card: '0 2px 8px rgba(20,33,61,0.06), 0 12px 28px -12px rgba(20,33,61,0.12)',
            cardHover: '0 8px 20px rgba(20,33,61,0.10), 0 24px 48px -16px rgba(20,33,61,0.22)',
          },
          borderRadius: { xl2: '1.25rem' },
        }
      }
    }