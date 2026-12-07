import { ArrowLeftRight, ArrowRight, RotateCw } from 'lucide-react';

function ArrayBoxes({ step, isChar = false }) {
  const items = Array.isArray(step.array) ? step.array : [];
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, padding: '14px 6px' }}>
      {items.map((val, idx) => {
        const isHighlighted = step.highlighted?.includes(idx);
        const isEliminated = step.eliminated?.includes(idx);
        const isSorted = step.sorted?.includes(idx);
        const isFound = step.foundIndex === idx;
        const pointer = step.pointers?.[idx];

        let borderColor = 'var(--aq-border)';
        let bg = 'var(--aq-viz-cell-bg)';
        if (isFound || isSorted) {
          borderColor = 'var(--aq-green)';
          bg = 'rgba(16, 185, 129, 0.16)';
        } else if (isHighlighted) {
          borderColor = 'var(--aq-cyan)';
          bg = 'rgba(0, 210, 255, 0.16)';
        }

        return (
          <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div
              style={{
                minWidth: 52,
                padding: '0 10px',
                height: 52,
                borderRadius: isChar ? 10 : 12,
                border: `2px solid ${borderColor}`,
                background: bg,
                opacity: isEliminated ? 0.32 : 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--aq-font-mono)',
                fontWeight: 700,
                fontSize: '0.96rem',
                transition: 'all 0.25s ease',
              }}
            >
              {String(val)}
            </div>
            <span style={{ fontSize: '0.72rem', color: 'var(--aq-text-muted)' }}>[{idx}]</span>
            {pointer && (
              <span className="aq-badge aq-badge-cyan" style={{ fontSize: '0.68rem', padding: '2px 7px' }}>
                {pointer}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function VisualizerStage({ algorithm, step }) {
  const vizType = algorithm?.vizType || 'ARRAY';

  if (vizType === 'FLOWCHART' && Array.isArray(step.flowchartSteps)) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '10px 4px' }}>
        {step.flowchartSteps.map((node, idx) => (
          <div
            key={idx}
            style={{
              background: 'var(--aq-viz-cell-bg)',
              border: '1px solid rgba(0, 210, 255, 0.35)',
              borderRadius: 12,
              padding: '12px 14px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            <span style={{ fontWeight: 700, color: 'var(--aq-cyan)', fontSize: '0.9rem' }}>{node.label}</span>
            <span style={{ fontFamily: 'var(--aq-font-mono)', fontSize: '0.84rem', color: 'var(--aq-text-secondary)' }}>
              {node.detail}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (vizType === 'LINKED_LIST') {
    const items = Array.isArray(step.array) ? step.array : [];
    const isDoubly = Boolean(step.isDoubly || algorithm.isDoubly);
    const isCircular = Boolean(step.isCircular || algorithm.isCircular);
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 8, padding: '16px 6px' }}>
        {items.map((val, idx) => {
          const active = step.highlighted?.includes(idx);
          const done = step.sorted?.includes(idx);
          const pointer = step.pointers?.[idx];
          return (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
                <div
                  style={{
                    display: 'flex',
                    borderRadius: 10,
                    overflow: 'hidden',
                    border: `2px solid ${done ? 'var(--aq-green)' : active ? 'var(--aq-cyan)' : 'var(--aq-border)'}`,
                    background: active ? 'rgba(0, 210, 255, 0.14)' : 'var(--aq-viz-cell-bg)',
                    fontFamily: 'var(--aq-font-mono)',
                  }}
                >
                  <span style={{ padding: '10px 14px', fontWeight: 700 }}>{val}</span>
                  <span style={{ padding: '10px 8px', borderLeft: '1px solid var(--aq-border)', fontSize: '0.72rem', color: 'var(--aq-text-muted)' }}>
                    next
                  </span>
                </div>
                {pointer && (
                  <span className="aq-badge aq-badge-cyan" style={{ fontSize: '0.68rem', padding: '2px 7px' }}>
                    {pointer}
                  </span>
                )}
              </div>
              {idx < items.length - 1 ? (
                isDoubly ? <ArrowLeftRight size={16} color="var(--aq-cyan)" /> : <ArrowRight size={16} color="var(--aq-cyan)" />
              ) : isCircular ? (
                <span className="aq-badge aq-badge-purple" style={{ fontSize: '0.72rem' }}>
                  <RotateCw size={12} /> HEAD
                </span>
              ) : (
                <span style={{ fontFamily: 'var(--aq-font-mono)', fontSize: '0.78rem', color: 'var(--aq-text-muted)' }}>
                  → null
                </span>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  if (vizType === 'STACK') {
    const items = Array.isArray(step.array) ? step.array : [];
    const reversed = [...items].map((val, idx) => ({ val, idx })).reverse();
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '12px 6px' }}>
        <div
          style={{
            minWidth: 210,
            minHeight: 140,
            border: '2px solid rgba(108, 92, 231, 0.45)',
            borderTop: 'none',
            borderRadius: '0 0 14px 14px',
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            gap: 8,
            background: 'var(--aq-bg-elevated)',
          }}
        >
          {reversed.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--aq-text-muted)', fontSize: '0.84rem', padding: 18 }}>
              [ Empty Stack ]
            </div>
          ) : (
            reversed.map(({ val, idx }, pos) => {
              const isTop = pos === 0;
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '8px 12px',
                    borderRadius: 8,
                    border: `1.5px solid ${isTop ? 'var(--aq-cyan)' : 'var(--aq-border)'}`,
                    background: isTop ? 'rgba(0, 210, 255, 0.16)' : 'var(--aq-viz-cell-bg)',
                    fontFamily: 'var(--aq-font-mono)',
                    fontWeight: 700,
                  }}
                >
                  <span>{String(val)}</span>
                  {isTop && <span className="aq-badge aq-badge-cyan" style={{ fontSize: '0.68rem' }}>TOP</span>}
                </div>
              );
            })
          )}
        </div>
      </div>
    );
  }

  if (vizType === 'QUEUE') {
    const items = Array.isArray(step.array) ? step.array : [];
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, padding: '14px 6px' }}>
        <div style={{ fontSize: '0.76rem', color: 'var(--aq-text-muted)' }}>
          {step.isCircular ? 'Circular Ring Buffer (FRONT → REAR wraps modulo capacity)' : 'FIFO Queue (FRONT leaves left, REAR enters right)'}
        </div>
        {items.length === 0 ? (
          <div style={{ color: 'var(--aq-text-muted)', fontSize: '0.86rem', padding: 18 }}>[ Empty Queue ]</div>
        ) : (
          <ArrayBoxes step={step} />
        )}
      </div>
    );
  }

  if (vizType === 'RECURSION') {
    const frames = Array.isArray(step.callStack) ? step.callStack : [];
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '12px 6px' }}>
        <div style={{ fontSize: '0.78rem', color: 'var(--aq-text-muted)', fontWeight: 600 }}>Call Stack Frames</div>
        {frames.length === 0 ? (
          <div style={{ color: 'var(--aq-green)', fontSize: '0.88rem', fontFamily: 'var(--aq-font-mono)' }}>
            Call stack unwound (empty) — Result: {Array.isArray(step.array) ? step.array.join(', ') : ''}
          </div>
        ) : (
          frames.map((frame, i) => {
            const isActive = i === frames.length - 1;
            return (
              <div
                key={i}
                style={{
                  padding: '9px 12px',
                  borderRadius: 9,
                  marginLeft: Math.min(i * 14, 56),
                  border: `1.5px solid ${isActive ? 'var(--aq-cyan)' : 'var(--aq-border)'}`,
                  background: isActive ? 'rgba(0, 210, 255, 0.14)' : 'var(--aq-viz-cell-bg)',
                  fontFamily: 'var(--aq-font-mono)',
                  fontSize: '0.84rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <span>{frame}</span>
                {isActive && <span className="aq-badge aq-badge-cyan" style={{ fontSize: '0.68rem' }}>ACTIVE</span>}
              </div>
            );
          })
        )}
      </div>
    );
  }

  if (vizType === 'TREE') {
    const nodes = Array.isArray(step.array) ? step.array : [];
    const levels = [nodes.slice(0, 1), nodes.slice(1, 3), nodes.slice(3, 7)].filter((l) => l.length > 0);
    let globalIdx = 0;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, padding: '14px 6px' }}>
        {levels.map((lvl, lIdx) => (
          <div key={lIdx} style={{ display: 'flex', justifyContent: 'center', gap: lIdx === 1 ? 48 : 20, flexWrap: 'wrap' }}>
            {lvl.map((val) => {
              const idx = globalIdx++;
              const active = step.highlighted?.includes(idx);
              const visited = step.sorted?.includes(idx);
              const found = step.foundIndex === idx;
              return (
                <div
                  key={idx}
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    border: `2px solid ${found || visited ? 'var(--aq-green)' : active ? 'var(--aq-cyan)' : 'var(--aq-border)'}`,
                    background: found || visited ? 'rgba(16, 185, 129, 0.16)' : active ? 'rgba(0, 210, 255, 0.18)' : 'var(--aq-viz-cell-bg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--aq-font-mono)',
                    fontWeight: 700,
                  }}
                >
                  {val}
                </div>
              );
            })}
          </div>
        ))}
        {Array.isArray(step.traversalOrder) && step.traversalOrder.length > 0 && (
          <div style={{ fontFamily: 'var(--aq-font-mono)', fontSize: '0.82rem', color: 'var(--aq-cyan)' }}>
            Traversal Order: [{step.traversalOrder.join(' → ')}]
          </div>
        )}
      </div>
    );
  }

  if (vizType === 'GRAPH') {
    const nodes = Array.isArray(step.array) ? step.array : [];
    const edges = Array.isArray(step.edges) ? step.edges : [];
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, padding: '12px 6px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14 }}>
          {nodes.map((v, idx) => {
            const active = step.highlighted?.includes(v) || step.highlighted?.includes(idx);
            const visited = step.sorted?.includes(v) || step.sorted?.includes(idx);
            return (
              <div
                key={v}
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  border: `2px solid ${active ? 'var(--aq-cyan)' : visited ? 'var(--aq-green)' : 'var(--aq-border)'}`,
                  background: active ? 'rgba(0, 210, 255, 0.2)' : visited ? 'rgba(16, 185, 129, 0.16)' : 'var(--aq-viz-cell-bg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--aq-font-mono)',
                  fontWeight: 700,
                }}
              >
                {v}
              </div>
            );
          })}
        </div>
        {edges.length > 0 && (
          <div style={{ fontFamily: 'var(--aq-font-mono)', fontSize: '0.78rem', color: 'var(--aq-text-muted)', textAlign: 'center' }}>
            Edges: {edges.join('  •  ')}
          </div>
        )}
        {step.auxStructure && (
          <div className="aq-badge aq-badge-cyan" style={{ fontFamily: 'var(--aq-font-mono)', fontSize: '0.78rem' }}>
            {step.auxStructure}
          </div>
        )}
      </div>
    );
  }

  if (vizType === 'GREEDY' && Array.isArray(step.greedyItems)) {
    return (
      <div style={{ overflowX: 'auto', padding: '8px 4px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem', fontFamily: 'var(--aq-font-mono)' }}>
          <thead>
            <tr style={{ color: 'var(--aq-text-muted)', borderBottom: '1px solid var(--aq-border)' }}>
              <th style={{ textAlign: 'left', padding: 8 }}>Item</th>
              <th style={{ textAlign: 'right', padding: 8 }}>Weight</th>
              <th style={{ textAlign: 'right', padding: 8 }}>Value</th>
              <th style={{ textAlign: 'right', padding: 8 }}>Ratio</th>
              <th style={{ textAlign: 'right', padding: 8 }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {step.greedyItems.map((it, i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--aq-border)' }}>
                <td style={{ padding: 8 }}>{it.name}</td>
                <td style={{ textAlign: 'right', padding: 8 }}>{it.weight}</td>
                <td style={{ textAlign: 'right', padding: 8 }}>{it.value}</td>
                <td style={{ textAlign: 'right', padding: 8, color: 'var(--aq-cyan)' }}>{it.ratio}</td>
                <td style={{ textAlign: 'right', padding: 8, color: it.status.includes('Taken') ? 'var(--aq-green)' : 'var(--aq-text-muted)' }}>
                  {it.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (vizType === 'DP_TABLE' && Array.isArray(step.dpRows)) {
    return (
      <div style={{ overflowX: 'auto', padding: '8px 4px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', fontFamily: 'var(--aq-font-mono)' }}>
          <thead>
            <tr style={{ color: 'var(--aq-cyan)', borderBottom: '1px solid var(--aq-border)' }}>
              <th style={{ textAlign: 'left', padding: 6 }}>State</th>
              {step.dpHeaders?.map((h, i) => (
                <th key={i} style={{ textAlign: 'center', padding: 6 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {step.dpRows.map((row, rIdx) => (
              <tr key={rIdx} style={{ borderBottom: '1px solid var(--aq-border)' }}>
                <td style={{ padding: 6, color: 'var(--aq-text-secondary)', fontWeight: 600 }}>{row.label}</td>
                {row.cells.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    style={{
                      textAlign: 'center',
                      padding: 6,
                      background: cell === 'Q' ? 'rgba(16, 185, 129, 0.2)' : 'transparent',
                      color: cell === 'Q' ? 'var(--aq-green)' : 'var(--aq-viz-cell-text)',
                      fontWeight: cell === 'Q' ? 700 : 400,
                    }}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return <ArrayBoxes step={step} isChar={vizType === 'STRING'} />;
}
