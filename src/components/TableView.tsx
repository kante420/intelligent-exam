import React from 'react';
import { DataTable } from '../types';
import { MathText } from './MathText';

interface TableViewProps {
  table: DataTable;
}

export const TableView: React.FC<TableViewProps> = ({ table }) => {
  return (
    <div className="data-table-wrapper">
      {table.caption && <div className="data-table-caption">{table.caption}</div>}
      <div className="data-table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              {table.headers.map((header, i) => (
                <th key={i}>
                  <MathText text={header} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rIdx) => {
              const isLast = table.highlightLastRow && rIdx === table.rows.length - 1;
              return (
                <tr key={rIdx} className={isLast ? 'row-highlight' : ''}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx}>
                      <MathText text={cell} />
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
