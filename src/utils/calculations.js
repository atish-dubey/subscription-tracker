import { differenceInDays, parseISO, addMonths, addYears } from 'date-fns';

export const calculateNextRenewal = (startDate, billingCycle) => {
  const start = parseISO(startDate);
  const today = new Date();
  let nextRenewal = start;

  if (billingCycle === 'monthly') {
    while (nextRenewal < today) {
      nextRenewal = addMonths(nextRenewal, 1);
    }
  } else if (billingCycle === 'annual') {
    while (nextRenewal < today) {
      nextRenewal = addYears(nextRenewal, 1);
    }
  }

  return nextRenewal;
};

export const getDaysUntilRenewal = (renewalDate) => {
  return differenceInDays(parseISO(renewalDate), new Date());
};

export const calculateMonthlySpend = (subscriptions) => {
  return subscriptions.reduce((total, sub) => {
    const monthlyAmount = sub.billingCycle === 'monthly' 
      ? parseFloat(sub.cost) 
      : parseFloat(sub.cost) / 12;
    return total + monthlyAmount;
  }, 0);
};

export const calculateAnnualSpend = (subscriptions) => {
  return subscriptions.reduce((total, sub) => {
    const annualAmount = sub.billingCycle === 'annual' 
      ? parseFloat(sub.cost) 
      : parseFloat(sub.cost) * 12;
    return total + annualAmount;
  }, 0);
};

export const getUpcomingRenewals = (subscriptions, days = 7) => {
  return subscriptions.filter(sub => {
    const daysUntil = getDaysUntilRenewal(sub.nextRenewalDate);
    return daysUntil >= 0 && daysUntil <= days;
  });
};