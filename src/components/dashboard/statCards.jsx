export default function StatCard({ title, value, subtitle, icon: Icon, colorClass }) {
    return (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 transition-all duration-200 hover:shadow-md hover:border-blue-200">
            <div className="flex items-center justify-between">

                <div>
                    <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
                    <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
                </div>

                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClass}`}>
                    <Icon className="w-6 h-6" />
                </div>

            </div>

            <div className="mt-4 flex items-center text-sm">
                <span className="text-slate-500">{subtitle}</span>
            </div>
        </div>
    );
}