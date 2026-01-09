'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { ChevronDown, Check, Search, X } from 'lucide-react';

interface RegionSelectProps {
    options: string[];
    value: string;
    onChange: (newValue: string) => void;
    className?: string;
}

export const RegionSelect = ({ options, value, onChange, className = '' }: RegionSelectProps) => {
    // Refs
    const containerRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);

    // State
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    // Filtered options based on search term
    const filteredOptions = useMemo(() =>
        options.filter((opt) => opt.toLowerCase().includes(searchTerm.toLowerCase()))
        , [options, searchTerm]);

    // Handle selection
    const handleSelect = (option: string) => {
        onChange(option);
        setIsOpen(false);
        setSearchTerm('');
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Focus search input when dropdown opens
    useEffect(() => {
        if (isOpen) {
            searchInputRef.current?.focus();
        }
    }, [isOpen]);

    return (
        <div className={`relative ${className}`} ref={containerRef}>
            {/* TRIGGER BUTTON */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center justify-between gap-2 w-full min-w-[200px] px-4 py-2.5 rounded-lg border text-sm font-medium transition-all duration-200 outline-none
                    ${isOpen
                        ? 'border-blue-500 ring-2 ring-blue-100 bg-white dark:bg-slate-800'
                        : 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-slate-800 hover:border-gray-400 dark:hover:border-gray-500'
                    }
                `}
                style={{
                    color: 'var(--fg-card)',
                    backgroundColor: isOpen ? 'var(--bg-card)' : undefined
                }}
            >
                <span className="truncate">{value}</span>
                <ChevronDown size={16} className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* DROPDOWN MENU */}
            {isOpen && (
                <div
                    className="absolute z-300 top-full left-0 mt-2 w-full rounded-xl shadow-2xl border animate-in fade-in zoom-in-95 duration-200 overflow-hidden"
                    style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-card)' }}
                >
                    {/* SEARCH HEADER */}
                    <div className="p-2 border-b" style={{ borderColor: 'var(--border-card)' }}>
                        <div className="relative flex items-center">
                            <Search className="absolute left-2.5 text-gray-400" size={16} />
                            <input
                                ref={searchInputRef}
                                type="text"
                                placeholder="Пошук області..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-9 pr-8 py-2 text-sm rounded-lg bg-gray-50 dark:bg-slate-900 border-none focus:ring-0 focus:outline-none placeholder-gray-400"
                                style={{ color: 'var(--fg-card)' }}
                            />
                            {searchTerm && (
                                <button
                                    onClick={() => setSearchTerm('')}
                                    className="absolute right-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                                >
                                    <X size={14} />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* OPTIONS LIST */}
                    <div className="max-h-[300px] overflow-y-auto p-1 custom-scrollbar">
                        {filteredOptions.length > 0 ? (
                            filteredOptions.map((option) => (
                                <button
                                    key={option}
                                    onClick={() => handleSelect(option)}
                                    className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors flex items-center justify-between
                                        ${value === option
                                            ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 font-semibold'
                                            : 'hover:bg-gray-100 dark:hover:bg-slate-700'
                                        }
                                    `}
                                    style={{ color: value === option ? undefined : 'var(--fg-card)' }}
                                >
                                    {option}
                                    {value === option && <Check size={16} />}
                                </button>
                            ))
                        ) : (
                            <div className="p-4 text-center text-xs text-gray-500">
                                Нічого не знайдено
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
