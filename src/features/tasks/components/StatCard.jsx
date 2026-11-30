import Card from "../../../components/ui/Card";
function StatCard({label, value, icon, description, color="primary"}){
    const IconComponent=icon;
    const colorMap = {
  primary: "text-[var(--color-primary)]",
  success: "text-[var(--color-success)]",
  warning: "text-[var(--color-warning)]",
  danger: "text-[var(--color-danger)]",
};
    return(
        <Card className="flex justify-between items-center">
            <div className="flex flex-col gap-3">
                <span className="text-sm font-medium text-[var(--color-muted-text)]">{label}</span>
                <h3 className="font-bold tabular-nums text-[var(--color-text)] text-3xl">{value}</h3>
                {description && <p className="text-sm text-[var(--color-muted-text)] font-semibold">{description}</p>}
            </div>
                {IconComponent && <IconComponent aria-hidden="true" className={`w-5 h-5 shrink-0 ${colorMap[color] || colorMap.primary}`}/>}
        </Card>
    )
}
export default StatCard;