import React from 'react';
interface NavItem {
    label: string;
    url?: string;
    children?: NavItem[];
}
interface HeaderProps {
    brandName?: string;
    navItems?: NavItem[];
}
export declare const Header: React.FC<HeaderProps>;
export {};
