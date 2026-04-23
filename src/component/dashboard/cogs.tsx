interface CogsProps {
    label: string;
    value: number;
    color: string;
    total: number;
  }
  
  export const CogsProgress = ({ label, value, color, total }: CogsProps) => {
    const percentage = total > 0 ? Math.min((value / total) * 100, 100) : 0;
    return (
      <div>
        <div className="flex justify-between text-sm mb-1">
          <span className="text-slate-600 font-medium">{label}</span>
          <span className="font-bold text-slate-800 font-mono">Rp {value.toLocaleString()}</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2.5">
          <div 
            className={`${color} h-2.5 rounded-full transition-all duration-500`} 
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>
    );
  };