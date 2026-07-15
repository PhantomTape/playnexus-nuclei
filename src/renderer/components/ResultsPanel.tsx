import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel particle-glass-panel">
        <h2 className="panel-title particle-text">Vulnerability Findings</h2>
        <div className="empty-state">
          <div className="empty-icon">⚡</div>
          <h3>Ready to Scan</h3>
          <p>Configure and start a Nuclei scan to discover vulnerabilities</p>
        </div>
      </div>
    );
  }

  const formatDuration = (ms?: number) => {
    if (!ms) return 'N/A';
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    return minutes > 0 ? `${minutes}m ${seconds % 60}s` : `${seconds}s`;
  };

  const findingsBySeverity = result.findings?.reduce((acc: any, f: any) => {
    acc[f.severity] = (acc[f.severity] || 0) + 1;
    return acc;
  }, {}) || {};

  return (
    <div className="results-panel particle-glass-panel">
      <h2 className="panel-title particle-text">Vulnerability Findings</h2>
      <div className="results-summary">
        <div className="summary-item">
          <strong>Status:</strong> 
          <span className={`status-${result.status}`}>{result.status}</span>
        </div>
        {result.duration && (
          <div className="summary-item">
            <strong>Duration:</strong> {formatDuration(result.duration)}
          </div>
        )}
        <div className="summary-item">
          <strong>Target:</strong> {result.target}
        </div>
        <div className="summary-item">
          <strong>Findings:</strong> {result.findings?.length || 0}
        </div>
        {result.totalTemplates && (
          <div className="summary-item">
            <strong>Templates:</strong> {result.scannedTemplates || 0}/{result.totalTemplates}
          </div>
        )}
        {Object.keys(findingsBySeverity).length > 0 && (
          <div className="summary-item">
            <strong>By Severity:</strong>
            {Object.entries(findingsBySeverity).map(([sev, count]: [string, any]) => (
              <span key={sev} className={`severity-badge severity-${sev}`}>
                {sev}: {count}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="results-content">
        {result.findings && result.findings.length > 0 ? (
          <div className="findings-list">
            {result.findings.map((finding: any, index: number) => (
              <div key={index} className={`finding-card severity-${finding.severity}`}>
                <div className="finding-header">
                  <div className="finding-title">
                    <span className="finding-name">{finding.name}</span>
                    <span className={`severity-tag severity-${finding.severity}`}>
                      {finding.severity}
                    </span>
                  </div>
                </div>
                <div className="finding-url">{finding.url}</div>
                {finding.description && (
                  <div className="finding-description">{finding.description}</div>
                )}
                {finding.tags && finding.tags.length > 0 && (
                  <div className="finding-tags">
                    {finding.tags.map((tag: string, i: number) => (
                      <span key={i} className="tag">{tag}</span>
                    ))}
                  </div>
                )}
                {finding.reference && finding.reference.length > 0 && (
                  <div className="finding-references">
                    <strong>References:</strong>
                    <ul>
                      {finding.reference.map((ref: string, i: number) => (
                        <li key={i}>
                          <a href={ref} target="_blank" rel="noopener noreferrer">{ref}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : result.status === 'completed' ? (
          <div className="empty-state">
            <div className="empty-icon">✅</div>
            <h3>No Vulnerabilities Found</h3>
            <p>The scan completed successfully with no findings</p>
          </div>
        ) : null}
      </div>
    </div>
  );
};
