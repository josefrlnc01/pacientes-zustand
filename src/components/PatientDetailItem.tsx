
import {  EnvelopeIcon, CalendarIcon, UserIcon, DocumentTextIcon } from '@heroicons/react/24/outline'

type PatientDetailItemProps = {
    label: string,
    data: string,
    icon?: 'user' | 'email' | 'calendar' | 'document'
}

const iconMap = {
    user: <UserIcon className="h-5 w-5 text-primary-600" />,
    email: <EnvelopeIcon className="h-5 w-5 text-blue-500" />,
    calendar: <CalendarIcon className="h-5 w-5 text-emerald-500" />,
    document: <DocumentTextIcon className="h-5 w-5 text-purple-500" />,
}

export default function PatientDetailItem({ label, data, icon = 'user' }: PatientDetailItemProps) {
    return (
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 p-2 bg-primary-50 rounded-full">
                    {iconMap[icon]}
                </div>
                <div>
                    <dt className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                        {label}
                    </dt>
                    <dd className="mt-1 text-lg font-semibold text-gray-900">
                        {data || 'No especificado'}
                    </dd>
                </div>
            </div>
        </div>
    )
}
