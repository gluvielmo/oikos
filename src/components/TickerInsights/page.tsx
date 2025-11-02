'use client';

import { useState } from 'react';
import styles from './page.module.css';

interface DateRange {
  start: string;
  end: string;
}

export default function TickerInsights() {
    const [ticker, setTicker] = useState('');
    const [compareTicker, setCompareTicker] = useState('');
    const [insight, setInsight] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [dateRange, setDateRange] = useState<DateRange>({ start: '', end: '' });
    const [showDateRange, setShowDateRange] = useState(false);
    
    const today = new Date().toISOString().split('T')[0];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setInsight('');

        try {
            const response = await fetch('/api/insights', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  ticker,
                  compareTicker: compareTicker || undefined,
                  dateRange: dateRange.start && dateRange.end ? dateRange : undefined
                }),
            });

            const data = await response.json();

            setInsight(data.insight || data.error);
            setShowDateRange(true);
        } catch {
            setInsight('Error getting your insights. Please try again.');
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className={styles.container}>
            <h2>Get insights by providing a Stock Ticker</h2>

            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.inputGroup}>
                    <input
                        type="text"
                        value={ticker}
                        onChange={(e) => setTicker(e.target.value.toUpperCase())}
                        placeholder="Enter ticker (e.g., NVDA)"
                        className={styles.input}
                        required
                    />
                    <input
                        type="text"
                        value={compareTicker}
                        onChange={(e) => setCompareTicker(e.target.value.toUpperCase())}
                        placeholder="(Optional) Compare with (e.g., MSFT)"
                        className={styles.input}
                    />
                </div>

                <button type="submit" disabled={isLoading} className={styles.button}>
                    {isLoading ? 'Analyzing...' : 'Get Insights'}
                </button>
            </form>

            {showDateRange && insight && (
                <div className={styles.dateRangeSection}>
                    <h3>Filter by Date Range (Optional)</h3>

                    <div className={styles.dateInputs}>
                        <input
                            type="date"
                            value={dateRange.start}
                            onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                            className={styles.dateInput}
                            max={today}
                        />
                        <span>to</span>
                        <input
                            type="date"
                            value={dateRange.end}
                            onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                            className={styles.dateInput}
                            max={today}
                        />
                        <button
                            onClick={handleSubmit}
                            disabled={isLoading}
                            className={styles.refreshButton}
                        >
                            Refresh with Date Range
                        </button>
                    </div>
                </div>
            )}

            {insight && (
                <div className={styles.insightContainer}>
                    <h3>Analysis</h3>
                    <div className={styles.insightText}>{insight}</div>
                </div>
            )}
        </div>
    )
}