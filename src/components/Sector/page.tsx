/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState } from 'react';

import styles from './page.module.css';

const SECTORS = [
    'Technology',
    'Healthcare',
    'Financial Services',
    'Energy',
    'Consumer Discretionary',
    'Consumer Staples',
    'Industrials',
    'Real Estate',
    'Utilities',
    'Materials',
    'Communication Services'
];

export default function SectorSelector() {
    const [selectedSector, setSelectedSector] = useState('');
    const [topCompanies, setTopCompanies] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (sector: string) => {
        setIsLoading(true);
        setSelectedSector(sector);
        setTopCompanies([]);

        try {
            const response = await fetch('/api/sector', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ sector }),
            });
    
            const data = await response.json();

            setTopCompanies(data.companies || []);
        } catch (error) {
            console.error('Error fetching sector data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <h2>Sector Analysis</h2>

            <div className={styles.sectorGrid}>
                {SECTORS.map((sector) => (
                <button
                    key={sector}
                    onClick={() => handleSubmit(sector)}
                        className={`${styles.sectorButton} ${
                            selectedSector === sector ? styles.active : ''
                        }`
                    }
                >
                    {sector}
                </button>
                ))}
            </div>

            {isLoading && (
                <div className={styles.loading}>Analyzing sector...</div>
            )}

            {topCompanies.length > 0 && (
                <div className={styles.companiesContainer}>
                    <h3>Top Companies in {selectedSector}</h3>
                    <div className={styles.companiesList}>
                        {topCompanies.map((company, idx) => (
                            <div key={idx} className={styles.companyCard}>
                                <div className={styles.companyHeader}>
                                    <strong>{company.ticker}</strong> - {company.name}
                                </div>
                                <div className={styles.companyInsight}>
                                    {company.insight}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}