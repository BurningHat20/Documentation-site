export const navigation = [
    {
        title: "Getting Started",
        items: [
            {
                title: "Introduction",
                href: "/",
                description: "Get started with the documentation"
            },
            {
                title: "Installation",
                href: "/installation",
                description: "How to install and set up"
            },
            {
                title: "Quick Start",
                href: "/quick-start",
                description: "Get up and running quickly"
            },
            {
                title: "Project Structure",
                href: "/structure",
                description: "Understand the project structure"
            },
        ],
    },
    {
        title: "Core Concepts",
        items: [
            {
                title: "Configuration",
                href: "/concepts/configuration",
                description: "Configure your application"
            },
            {
                title: "Theming",
                href: "/concepts/theming",
                description: "Customize the look and feel"
            },
            {
                title: "Typography",
                href: "/concepts/typography",
                description: "Typography system"
            },
        ],
    },
    {
        title: "Components",
        items: [
            {
                title: "Overview",
                href: "/components",
                description: "Component library overview"
            },
            {
                title: "Button",
                href: "/components/button",
                description: "Button component documentation"
            },
            {
                title: "Card",
                href: "/components/card",
                description: "Card component documentation"
            },
            {
                title: "Dialog",
                href: "/components/dialog",
                description: "Dialog component documentation"
            },
            {
                title: "Input",
                href: "/components/input",
                description: "Input component documentation"
            },
        ],
    },
    {
        title: "API Reference",
        items: [
            {
                title: "CLI",
                href: "/api/cli",
                description: "Command line interface"
            },
            {
                title: "Hooks",
                href: "/api/hooks",
                description: "React hooks reference"
            },
            {
                title: "Utilities",
                href: "/api/utilities",
                description: "Utility functions"
            },
        ],
    },
    {
        title: "Examples",
        items: [
            {
                title: "Basic Usage",
                href: "/examples/basic",
                description: "Basic usage examples"
            },
            {
                title: "Advanced Patterns",
                href: "/examples/advanced",
                description: "Advanced implementation patterns"
            },
        ],
    },
];

// Flatten navigation for search and routing
export const flattenedNavigation = navigation.reduce((acc, section) => {
    return [...acc, ...section.items];
}, []);

// Get navigation context (prev/next)
export function getNavigationContext(currentHref) {
    const allPages = flattenedNavigation;
    const currentIndex = allPages.findIndex(page => page.href === currentHref);

    return {
        prev: currentIndex > 0 ? allPages[currentIndex - 1] : null,
        next: currentIndex < allPages.length - 1 ? allPages[currentIndex + 1] : null,
    };
}

// Get breadcrumbs
export function getBreadcrumbs(pathname) {
    const paths = pathname.split('/').filter(Boolean);
    const breadcrumbs = [{ title: 'Home', href: '/' }];

    let currentPath = '';
    paths.forEach(path => {
        currentPath += `/${path}`;
        const page = flattenedNavigation.find(p => p.href === currentPath);
        if (page) {
            breadcrumbs.push({ title: page.title, href: page.href });
        }
    });

    return breadcrumbs;
}