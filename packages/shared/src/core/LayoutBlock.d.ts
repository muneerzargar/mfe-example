import React from 'react';
import type { SDUIConfig } from './types';
interface LayoutBlockProps {
    placement?: string;
    children?: SDUIConfig[];
    [key: string]: any;
}
export declare const LayoutBlock: React.FC<LayoutBlockProps>;
export {};
