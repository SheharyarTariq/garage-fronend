
export type Day = {
  name: string;
  enabled: boolean;
  openTime: string;
  closeTime: string;
  is24Hours: boolean;
  hasSecondTimeSlot: boolean;
  secondTimeSlotStart: string;
  secondTimeSlotEnd: string;
};

export const defaultDays: Day[] = [
  {
    name: "Monday",
    enabled: false,
    openTime: "09:00",
    closeTime: "17:00",
    is24Hours: false,
    hasSecondTimeSlot: false,
    secondTimeSlotStart: "",
    secondTimeSlotEnd: "",
  },
  {
    name: "Tuesday",
    enabled: false,
    openTime: "09:00",
    closeTime: "17:00",
    is24Hours: false,
    hasSecondTimeSlot: false,
    secondTimeSlotStart: "",
    secondTimeSlotEnd: "",
  },
  {
    name: "Wednesday",
    enabled: false,
    openTime: "09:00",
    closeTime: "17:00",
    is24Hours: false,
    hasSecondTimeSlot: false,
    secondTimeSlotStart: "",
    secondTimeSlotEnd: "",
  },
  {
    name: "Thursday",
    enabled: false,
    openTime: "09:00",
    closeTime: "17:00",
    is24Hours: false,
    hasSecondTimeSlot: false,
    secondTimeSlotStart: "",
    secondTimeSlotEnd: "",
  },
  {
    name: "Friday",
    enabled: false,
    openTime: "09:00",
    closeTime: "17:00",
    is24Hours: false,
    hasSecondTimeSlot: false,
    secondTimeSlotStart: "",
    secondTimeSlotEnd: "",
  },
  {
    name: "Saturday",
    enabled: false,
    openTime: "09:00",
    closeTime: "17:00",
    is24Hours: false,
    hasSecondTimeSlot: false,
    secondTimeSlotStart: "",
    secondTimeSlotEnd: "",
  },
  {
    name: "Sunday",
    enabled: false,
    openTime: "09:00",
    closeTime: "17:00",
    is24Hours: false,
    hasSecondTimeSlot: false,
    secondTimeSlotStart: "",
    secondTimeSlotEnd: "",
  },
];
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import CheckboxWithLabel from "../../check-box";
import Input from "../../Input";


interface BusinessHoursProps {
  days: Day[];
  setDays: (days: Day[]) => void;
}

export const generateOpeningHours = (days: Day[]) => {
  return days.flatMap((day, index) => {
    if (!day.enabled) return [];

    const entries = [];

    if (day.is24Hours) {
      entries.push({
        day_of_week: index,
        start_time: "00:00",
        end_time: "23:59",
      });
    } else if (day.hasSecondTimeSlot) {
      // First shift
      entries.push({
        day_of_week: index,
        start_time: day.openTime,
        end_time: day.closeTime,
      });
      // Second shift
      entries.push({
        day_of_week: index,
        start_time: day.secondTimeSlotStart,
        end_time: day.secondTimeSlotEnd,
      });
    } else {
      // Single shift: from opening time to closing time
      entries.push({
        day_of_week: index,
        start_time: day.openTime,
        end_time: day.closeTime,
      });
    }

    return entries;
  });
};

export default function BusinessHours({ days, setDays }: BusinessHoursProps) {
  const t = useTranslations('BusinessHours');
  const toggleDay = (index: number) => {
    const updated = [...days];
    updated[index].enabled = !updated[index].enabled;
    setDays(updated);
  };

  const updateTime = (
    index: number,
    field:
      | "openTime"
      | "closeTime"
      | "secondTimeSlotStart"
      | "secondTimeSlotEnd",
    value: string
  ) => {
    const day = days[index];

    if (field === "closeTime" && value <= day.openTime) {
      toast.error(t('errors.closeAfterOpen'));
      return;
    }
    if (field === "secondTimeSlotStart" && value <= day.closeTime) {
      toast.error(t('errors.secondStartAfterFirst'));
      return;
    }  if (field === "secondTimeSlotEnd" && value <= day.secondTimeSlotStart) {
      toast.error(t('errors.secondEndAfterStart'));
      return;
    }
      if (field === "openTime" && value >= day.closeTime) {
      toast.error(t('errors.openBeforeClose'));
      return;
    }

    toast.success(t('timeChanged'))
    const updated = [...days];
    updated[index][field] = value;
    setDays(updated);
  };

  const toggle24Hours = (index: number) => {
    const updated = [...days];
    updated[index].is24Hours = !updated[index].is24Hours;
    if (updated[index].is24Hours) {
      updated[index].hasSecondTimeSlot = false;
    }
    setDays(updated);
  };

  const toggleBreak = (index: number) => {
    const updated = [...days];
    updated[index].hasSecondTimeSlot = !updated[index].hasSecondTimeSlot;
    setDays(updated);
  };

  return (
    <div className="space-y-4 p-4">
      {days.map((day, idx) => (
        <div
          key={day.name}
          className="flex flex-col gap-y-3 border-b border-gray-300 pb-4"
        >
          {/* Day toggle */}
          <CheckboxWithLabel
            id={day.name}
            name={day.name}
            label={day.name}
            checked={day.enabled}
            onChange={() => toggleDay(idx)}
          />

          {/* If enabled, show time pickers */}
          {day.enabled && (
            <div className="flex flex-col gap-3 ml-6">
              {/* Main working hours */}
              {!day.is24Hours && (
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <span className="text-sm text-gray-600 w-20">
                    {t('firstSlot')}
                  </span>
                  <div className="flex items-center gap-3">
                    <Input
                      type="time"
                      name="openTime"
                      value={day.openTime}
                      onChange={(e) =>
                        updateTime(idx, "openTime", e.target.value)
                      }
                      placeholder={t('open')}
                      className="w-[140px] py-2"
                    />
                    <span className="text-gray-700">-</span>
                    <Input
                      type="time"
                      name="closeTime"
                      value={day.closeTime}
                      onChange={(e) =>
                        updateTime(idx, "closeTime", e.target.value)
                      }
                      placeholder={t('close')}
                      className="w-[140px] py-2"
                    />
                  </div>
                </div>
              )}

              {/* 24 hours and break checkboxes */}
              <div className="flex flex-col sm:flex-row gap-3">
                <CheckboxWithLabel
                  id={`${day.name}-24hrs-${idx}`}
                  name={`${day.name}-24hrs-${idx}`}
                  label={t('twentyFourHours')}
                  checked={day.is24Hours}
                  onChange={() => toggle24Hours(idx)}
                />

                {!day.is24Hours && (
                  <CheckboxWithLabel
                    id={`${day.name}-break-${idx}`}
                    name={`${day.name}-break-${idx}`}
                    label={t('addAdditionalTimeSlot')}
                    checked={day.hasSecondTimeSlot}
                    onChange={() => toggleBreak(idx)}
                  />
                )}
              </div>

              {/* Additional time slot */}
              {day.hasSecondTimeSlot && !day.is24Hours && (
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-gray-50 p-3 rounded-md">
                  <span className="text-sm text-gray-600 w-20">
                    {t('secondSlot')}
                  </span>
                  <div className="flex items-center gap-3">
                    <Input
                      type="time"
                      name="secondTimeSlotStart"
                      value={day.secondTimeSlotStart}
                      onChange={(e) =>
                        updateTime(idx, "secondTimeSlotStart", e.target.value)
                      }
                      placeholder={t('startTime')}
                      className="w-[140px] py-2"
                    />
                    <span className="text-gray-700">-</span>
                    <Input
                      type="time"
                      name="secondTimeSlotEnd"
                      value={day.secondTimeSlotEnd}
                      onChange={(e) =>
                        updateTime(idx, "secondTimeSlotEnd", e.target.value)
                      }
                      placeholder={t('endTime')}
                      className="w-[140px] py-2"
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
