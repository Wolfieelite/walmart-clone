interface UserActionProps {
    icon: React.ReactNode;
    label: string;
    subLabel?: string;
}


function UserAction({ icon, label, subLabel }: UserActionProps) {
  return (
    <li className="flex items-center gap-2">
        {icon}
        <div className="flex flex-col">
            <span>{label}</span>
            {subLabel && <span className="font-bold">{subLabel}</span>}
        </div>
    </li>
  )
}

export default UserAction