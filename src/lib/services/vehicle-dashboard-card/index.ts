
type TranslationFn = (key: string) => string;

export function getVehicleCardsInitialData(totalGarages:number, monthly_expense:number, yearly_expense:number, yearly_expense_change:number, monthly_expense_change:number, t?: TranslationFn) {
  const totalVehicles = totalGarages;
  const yearlyExpense = yearly_expense;
  const monthlyExpense = monthly_expense;

  return [
    {
      id: 'total-vehicles',
      title: t ? t('cards.totalVehicles') : 'Total Vehicles',
      value: totalVehicles,
      icon: 'car.svg',
      iconBgColor: 'bg-Primary/20',
      subText: {
        prefixIcon: '',
        text: '',
        textColor: 'text-Primary',
      },
    },
    {
      id: 'yearly-expense',
      title: t ? t('cards.yearlyExpense') : 'Yearly Expense',
      value: yearlyExpense,
      icon: 'tool.svg',
      iconBgColor: 'bg-green-100',
      subText: {
        value: yearly_expense_change,
        prefixIcon: yearly_expense_change > 0 ? 'up-arrow-green.svg':'down-arrow-green.svg',
        text: '',
        textColor: 'text-green-600',
      },
    },
    {
      id: 'monthly-expense',
      title: t ? t('cards.monthlyExpense') : 'Monthly Expense',
      value: monthlyExpense,
      icon: 'tool.svg',
      iconBgColor: 'bg-Primary/20',
      subText: {
        value: monthly_expense_change,
        prefixIcon: monthly_expense_change > 0 ? 'up-arrow-primary.svg' : 'arrow-down.svg',
        text: '',
        textColor: 'text-Primary',
      },
    }
  ];
}
