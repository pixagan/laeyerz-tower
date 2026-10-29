// Copyright 2026 Pixagan Technologies
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.


import React, { useMemo, useState, useEffect } from 'react';

function JsonViewer({
    data,
    collapsed = 1,          // default collapsed depth; 0 = fully expanded
    maxHeight = '90vh',     // container max height with scroll
    className = '',
    style = {},
    theme = 'light',        // 'light' | 'dark'
    filename = 'data.json', // for download
    selectedNode = null,
    selectNodeRequest = null,
    showToolbar = false,
}) {
    const parsedData = useMemo(() => {
        if (typeof data === 'string') {
            try {
                return JSON.parse(data);
            } catch (e) {
                return { __invalid__: true, raw: data, error: e.message };
            }
        }
        return data;
    }, [data]);

    const [globalControl, setGlobalControl] = useState({ action: 'none', version: 0 });

    const colors = theme === 'dark'
        ? {
            bg: '#1e1e1e',
            text: '#eaeaea',
            key: '#9cdcfe',
            string: '#ce9178',
            number: '#b5cea8',
            boolean: '#dcdcaa',
            null: '#c586c0',
            brace: '#6a9955',
            border: '#2c2c2c',
          }
        : {
            bg: '#fafafa',
            text: '#1f2937',
            key: '#1d4ed8',
            string: '#b91c1c',
            number: '#047857',
            boolean: '#a16207',
            null: '#7c3aed',
            brace: '#6b7280',
            border: '#e5e7eb',
          };

    const containerStyle = {
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
        fontSize: 13,
        lineHeight: 1.5,
        background: colors.bg,
        color: colors.text,
        border: `1px solid ${colors.border}`,
        borderRadius: 6,
        padding: '8px 10px',
        overflow: 'auto',
        maxHeight,
        ...style,
    };

    const btnStyle = {
        fontSize: 12,
        padding: '4px 8px',
        marginRight: 6,
        border: `1px solid ${colors.border}`,
        borderRadius: 4,
        background: 'transparent',
        color: colors.text,
        cursor: 'pointer',
    };

    const toolbarStyle = { marginBottom: 8, display: 'flex', alignItems: 'center' };

    const handleCopy = async () => {
        try {
            const text = JSON.stringify(parsedData.__invalid__ ? parsedData.raw : parsedData, null, 2);
            await navigator.clipboard.writeText(text);
        } catch (_) {}
    };

    const handleDownload = () => {
        const blob = new Blob(
            [JSON.stringify(parsedData.__invalid__ ? parsedData.raw : parsedData, null, 2)],
            { type: 'application/json;charset=utf-8' }
        );
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
    };

    if (parsedData && parsedData.__invalid__) {
        return (
            <div className={className} style={containerStyle}>
                {showToolbar == true && (
                <div style={{ ...toolbarStyle }}>
                    <button style={btnStyle} onClick={handleCopy}>Copy</button>
                    <button style={btnStyle} onClick={handleDownload}>Download</button>
                    <span style={{ marginLeft: 'auto', color: colors.boolean }}>
                        Invalid JSON: {parsedData.error}
                    </span>
                </div>
                )}
                <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{parsedData.raw}</pre>
            </div>
        );
    }

    return (
        <div className={className} style={containerStyle}>
            <div style={toolbarStyle}>
                <button
                    style={btnStyle}
                    onClick={() => setGlobalControl({ action: 'expand', version: globalControl.version + 1 })}
                >
                    Expand all
                </button>
                <button
                    style={btnStyle}
                    onClick={() => setGlobalControl({ action: 'collapse', version: globalControl.version + 1 })}
                >
                    Collapse all
                </button>
              
            </div>
            <JsonNode
                name={null}
                value={parsedData}
                depth={0}
                collapsedDepth={collapsed}
                colors={colors}
                globalControl={globalControl}
                selectedNode={selectedNode}
                selectNodeRequest={selectNodeRequest}
            />
        </div>
    );
}

function JsonNode({ name, value, depth, collapsedDepth, colors, globalControl, selectedNode, selectNodeRequest }) {
    const isObject = value !== null && typeof value === 'object' && !Array.isArray(value);
    const isArray = Array.isArray(value);
    const isCollection = isObject || isArray;

    const [collapsed, setCollapsed] = useState(depth >= collapsedDepth);

    useEffect(() => {
        if (globalControl.action === 'expand') setCollapsed(false);
        if (globalControl.action === 'collapse') setCollapsed(true);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [globalControl.version]);

    const toggle = () => setCollapsed(c => !c);

    const isSelected = selectedNode && value && selectedNode === value;

    const keyStyle = { color: colors.key, marginRight: 6 };
    const braceStyle = { color: colors.brace };
    const rowStyle = { display: 'flex', alignItems: 'baseline' };
    const childContainer = { paddingLeft: 16, borderLeft: `1px dashed ${colors.border}`, marginLeft: 6 };


    const selectBtnStyle = {
        cursor: 'pointer',
        border: `1px solid ${colors.border}`,
        borderRadius: 4,
        background: 'transparent',
        color: colors.text,
        padding: '0 6px',
        marginLeft: 8,
        lineHeight: 1.6,
        fontSize: 12,
    };

    const renderPrimitive = (v) => {
        if (v === null) return <span style={{ color: colors.null }}>null</span>;
        if (typeof v === 'string') return <span style={{ color: colors.string }}>"{v}"</span>;
        if (typeof v === 'number') return <span style={{ color: colors.number }}>{String(v)}</span>;
        if (typeof v === 'boolean') return <span style={{ color: colors.boolean }}>{String(v)}</span>;
        return <span>{String(v)}</span>;
    };

    if (!isCollection) {
        return (
            <div style={rowStyle}>
                {name !== null && <span style={keyStyle}>"{name}"</span>}
                {name !== null && <span>:</span>}
                <span style={{ marginLeft: 6 }}>{renderPrimitive(value)}</span>
                {selectNodeRequest && (
                    <button
                        onClick={() => selectNodeRequest(value)}
                        aria-label="select-node"
                        style={selectBtnStyle}
                    >
                        Select
                    </button>
                )}
                {isSelected && <span style={{ marginLeft: 8, color: colors.key }}>(selected)</span>}
            </div>
        );
    }

    const entries = isArray ? value.map((v, i) => [i, v]) : Object.entries(value);
    const open = isArray ? '[' : '{';
    const close = isArray ? ']' : '}';
    const summary = isArray ? `${entries.length} item${entries.length !== 1 ? 's' : ''}` : `${entries.length} key${entries.length !== 1 ? 's' : ''}`;

    return (
        <div>
            <div style={rowStyle}>
                <button
                    onClick={toggle}
                    aria-label="toggle"
                    style={{
                        cursor: 'pointer',
                        border: `1px solid ${colors.border}`,
                        borderRadius: 4,
                        background: 'transparent',
                        color: colors.text,
                        padding: '0 6px',
                        marginRight: 6,
                        lineHeight: 1.6,
                    }}
                >
                    {collapsed ? '▸' : '▾'}
                </button>
                {name !== null && <span style={keyStyle}>"{name}"</span>}
                {name !== null && <span>:</span>}
                <span style={{ marginLeft: 6 }}>
                    <span style={braceStyle}>{open}</span>
                    {collapsed ? <span style={{ color: colors.boolean }}> … {summary} </span> : null}
                    <span style={braceStyle}>{close}</span>
                </span>
                {/* {!collapsed && selectNodeRequest && (
                    <button
                        onClick={() => selectNodeRequest(value)}
                        aria-label="select-node"
                        style={selectBtnStyle}
                    >
                        Select
                    </button>
                )}
                {isSelected && <span style={{ marginLeft: 8, color: colors.key }}>(selected)</span>} */}
            </div>
            {!collapsed && entries.length > 0 && (
                <div style={childContainer}>
                    {entries.map(([k, v]) => (
                        <JsonNode
                            key={k}
                            name={k}
                            value={v}
                            depth={depth + 1}
                            collapsedDepth={collapsedDepth}
                            colors={colors}
                            globalControl={globalControl}
                            selectedNode={selectedNode}
                            selectNodeRequest={selectNodeRequest}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default JsonViewer;