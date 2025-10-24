import { Workshop, DashboardCard } from "@/lib/types/common";
type TranslationFn = (key: string) => string;

export function getCardsInitialData(garages: Workshop[], t: TranslationFn): DashboardCard[] {
  const totalGarages = garages.length;
  const activeGarages = garages.filter(g => g.status === 'APPROVED').length;
  const pendingGarages = garages.filter(g => g.status === 'PENDING').length;
  const rejectedGarages = garages.filter(g => g.status === 'REJECTED').length;

  return [
    {
      id: 'total-garages',
      title: t('totalGarages'),
      value: totalGarages,
      icon: 'car.svg',
      iconBgColor: 'bg-Primary/20',
      subText: {
        value: pendingGarages,
        prefixIcon: 'arrow-up-garage.svg',
        text: t('newThisMonth'),
        textColor: 'text-Primary',
      },
    },
    {
      id: 'active-workshops',
      title: t('activeWorkshops'),
      value: activeGarages,
      icon: 'tool.svg',
      iconBgColor: 'bg-green-100',
      subText: {
        value: activeGarages,
        prefixIcon: 'arrow-up-active.svg',
        text: t('activeToday'),
        textColor: 'text-green-600',
      },
    },
    {
      id: 'pending-workshops',
      title: t('pendingWorkshops'),
      value: pendingGarages,
      icon: 'calendar.svg',
      iconBgColor: 'bg-yellow-100',
      subText: {
        value: pendingGarages,
        prefixIcon: 'time.svg',
        text: t('awaitingApproval'),
        textColor: 'text-yellow-600',
      },
    },
    {
      id: 'rejected-workshops',
      title: t('rejectedWorkshops'),
      value: rejectedGarages,
      icon: 'denied.svg',
      iconBgColor: 'bg-FieryRose/20',
      subText: {
        value: rejectedGarages,
        prefixIcon: 'info.svg',
        text: t('fromLastMonth'),
        textColor: 'text-FieryRose',
      },
    },
  ];
}
