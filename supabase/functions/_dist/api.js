// 자동 생성 파일 — 직접 고치지 마세요. 원본: supabase/functions/api/handler.ts (npm run build:functions)
// sha256:978e9135a8e3
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// supabase/functions/_shared/domain.js
var domain_exports = {};
__export(domain_exports, {
  CHECKLIST_ITEMS: () => CHECKLIST_ITEMS,
  EMPTY_DIAG: () => EMPTY_DIAG,
  FAQS: () => FAQS,
  HOLIDAYS: () => HOLIDAYS,
  HOLIDAY_SOURCE: () => HOLIDAY_SOURCE,
  INSURANCE_LABEL: () => INSURANCE_LABEL,
  RISK_QUESTIONS: () => RISK_QUESTIONS,
  RULES_FILE: () => RULES_FILE,
  STATUS_LABEL: () => STATUS_LABEL,
  TYPE_LABEL: () => TYPE_LABEL,
  VERDICT_LABEL: () => VERDICT_LABEL,
  WEEKEND_HOLIDAYS: () => WEEKEND_HOLIDAYS,
  addDays: () => addDays,
  addMonthsYM: () => addMonthsYM,
  alertDates: () => alertDates,
  allRules: () => allRules,
  areaCounts: () => areaCounts,
  buildIcs: () => buildIcs,
  buildMemo: () => buildMemo,
  checkMinimumWage: () => checkMinimumWage,
  classifyClock: () => classifyClock,
  computeChecklist: () => computeChecklist,
  computeDeadlines: () => computeDeadlines,
  computePayrollLine: () => computePayrollLine,
  computeTodos: () => computeTodos,
  conditionAt: () => conditionAt,
  createEmptyState: () => createEmptyState,
  createSeed: () => createSeed,
  currentTimes: () => currentTimes,
  dailyWorkerIncomeTax: () => dailyWorkerIncomeTax,
  dayPlan: () => dayPlan,
  detectPII: () => detectPII,
  diagnose: () => diagnose,
  diagnosisSteps: () => diagnosisSteps,
  diffDays: () => diffDays,
  draftLines: () => draftLines,
  employeeInsurance: () => employeeInsurance,
  estimateSeverance: () => estimateSeverance,
  evaluateRisk: () => evaluateRisk,
  fmtMD: () => fmtMD,
  foreignSignal: () => foreignSignal,
  isHHMM: () => isHHMM,
  isISODate: () => isISODate,
  isUnder5: () => isUnder5,
  judgeInsurance: () => judgeInsurance,
  leaveAccrual: () => leaveAccrual,
  monthOf: () => monthOf,
  payrollLines: () => payrollLines,
  payrollPeriodFor: () => payrollPeriodFor,
  pendingAttendanceIn: () => pendingAttendanceIn,
  premiumTotals: () => premiumTotals,
  premiums: () => premiums,
  quickWage: () => quickWage,
  registerHolidays: () => registerHolidays,
  resolveRule: () => resolveRule,
  searchFaq: () => searchFaq,
  severanceAmount: () => severanceAmount,
  weekday: () => weekday,
  weeklyHours: () => weeklyHours
});
var rules_default = {
  schema: "bix-rules/1",
  generatedAt: "2026-11-04",
  basis: "2026-11-04 기준 국가법령정보센터 현행·시행예정 조문(data/laws), 고용노동부·보건복지부 고시와 보도자료",
  howToRead: {
    values: "시행 구간(effectiveFrom~effectiveTo)별 값. 계산기는 기준일이 들어가는 값을 고른다.",
    status: {
      verified: "1차 출처 원문에서 확인",
      partial: "일부만 확인 (note 참고)",
      announced: "정부 의결·발표만 있고 법령 개정 전",
      pending: "법률은 바뀌었지만 금액·범위를 정할 시행령이 없음",
      needsExpert: "노무사 확인 필요"
    },
    "sources.check": "build_rules.py가 data/laws 조문에서 quote를 찾은 결과와 조문 해시. 해시가 바뀌면 원문이 바뀐 것이므로 다시 확인한다.",
    "appliesTo.minEmployees": "이 인원 이상 사업장에만 적용"
  },
  rules: [
    {
      id: "minimumWage.hourly",
      label: "최저임금 시간급",
      category: "wage",
      unit: "원",
      check: "A1",
      usedIn: [
        "08"
      ],
      values: [
        {
          value: 10320,
          effectiveFrom: "2026-01-01",
          effectiveTo: "2026-12-31",
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "notice",
              ref: "고용노동부고시 제2025-47호",
              quote: "10,320원",
              file: "2026년 적용 최저임금 고시(고용노동부 고시 제2025-47호).pdf",
              url: "https://www.moel.go.kr/info/lawinfo/instruction/view.do?bbs_seq=20250800121",
              check: {
                ok: true
              }
            },
            {
              type: "law",
              law: "최저임금법",
              article: "제10조",
              quote: "고시",
              paragraph: 1,
              ref: "최저임금법#제10조①",
              check: {
                ok: true,
                versionFrom: "2020-05-26",
                versionStatus: "current",
                hash: "48920df0c0c8",
                lawEffective: "2020-05-26",
                lawNumber: "법률 제17326호"
              }
            }
          ]
        },
        {
          value: 10700,
          effectiveFrom: "2027-01-01",
          effectiveTo: "2027-12-31",
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "notice",
              ref: "고용노동부고시 제2026-60호",
              quote: "10,700원",
              file: "2027년 적용 최저임금 고시(고용노동부 고시 제2026-60호).pdf",
              url: "https://www.moel.go.kr/info/lawinfo/instruction/view.do?bbs_seq=20260800150",
              check: {
                ok: true
              }
            }
          ]
        }
      ]
    },
    {
      id: "minimumWage.monthly209h",
      label: "최저임금 월 환산액(주 40시간, 209시간)",
      category: "wage",
      unit: "원",
      check: "A1",
      usedIn: [
        "08"
      ],
      values: [
        {
          value: 2156880,
          effectiveFrom: "2026-01-01",
          effectiveTo: "2026-12-31",
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "notice",
              ref: "고용노동부고시 제2025-47호",
              quote: "2,156,880원",
              file: "2026년 적용 최저임금 고시(고용노동부 고시 제2025-47호).pdf",
              check: {
                ok: true
              }
            }
          ]
        },
        {
          value: 2236300,
          effectiveFrom: "2027-01-01",
          effectiveTo: "2027-12-31",
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "notice",
              ref: "고용노동부고시 제2026-60호",
              quote: "2,236,300원",
              file: "2027년 적용 최저임금 고시(고용노동부 고시 제2026-60호).pdf",
              check: {
                ok: true
              }
            }
          ]
        }
      ],
      note: "참고 표시용. 판정은 시간급 환산으로 한다."
    },
    {
      id: "minimumWage.probation",
      label: "수습 중 최저임금 감액",
      category: "wage",
      unit: "비율",
      check: "C1",
      usedIn: [
        "08"
      ],
      values: [
        {
          value: {
            reduction: 0.1,
            maxMonths: 3,
            minContractYears: 1,
            excludeSimpleLabor: true
          },
          effectiveFrom: "2019-01-01",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "최저임금법",
              article: "제5조",
              quote: "1년 이상의 기간을 정하여 근로계약을 체결하고 수습 중에 있는 근로자로서 수습을 시작한 날부터 3개월 이내인 사람",
              paragraph: 2,
              ref: "최저임금법#제5조②",
              check: {
                ok: true,
                versionFrom: "2020-05-26",
                versionStatus: "current",
                hash: "08488bfd2a04",
                lawEffective: "2020-05-26",
                lawNumber: "법률 제17326호"
              }
            },
            {
              type: "law",
              law: "최저임금법 시행령",
              article: "제3조",
              quote: "100분의 10을 뺀 금액",
              ref: "최저임금법 시행령#제3조",
              check: {
                ok: true,
                versionFrom: "2019-01-01",
                versionStatus: "current",
                hash: "97910993c56b",
                lawEffective: "2019-01-01",
                lawNumber: "대통령령 제29469호"
              }
            },
            {
              type: "notice",
              ref: "고용노동부고시 제2018-23호 (단순노무직종)",
              quote: "단순노무종사자",
              file: "최저임금법 제5조에 따른 단순노무직종 근로자 지정 고시문.pdf",
              check: {
                ok: true
              }
            }
          ]
        }
      ],
      note: "단순노무 직무면 수습 감액을 할 수 없어요. 서비스는 감액하지 않고 계산해요."
    },
    {
      id: "minimumWage.inclusion.excludedShare",
      label: "최저임금 산입 제외 비율 (정기상여금·현금 복리후생비)",
      category: "wage",
      unit: "비율",
      check: "A10",
      usedIn: [
        "08"
      ],
      values: [
        {
          value: {
            bonus: 0,
            welfareCash: 0
          },
          effectiveFrom: "2024-01-01",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "최저임금법",
              article: "제2조",
              quote: "2024년부터는 100분의 0",
              addendum: "15666",
              ref: "최저임금법#부칙(제15666호)제2조",
              check: {
                ok: true,
                versionFrom: null,
                versionStatus: "current",
                hash: "5bec96672f5d",
                lawEffective: "2020-05-26",
                lawNumber: "법률 제17326호"
              }
            }
          ]
        }
      ],
      note: "매월 1회 이상 정기 지급분은 전액 산입. 소정근로 외 임금은 제외(최저임금법 제6조④1)."
    },
    {
      id: "weeklyHoliday.minWeeklyHours",
      label: "주휴·연차 적용 최소 주 소정근로시간",
      category: "wage",
      unit: "시간",
      check: "A9",
      usedIn: [
        "08",
        "13"
      ],
      values: [
        {
          value: 15,
          effectiveFrom: "2008-03-21",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제18조",
              quote: "15시간 미만인 근로자에 대하여는 제55조와 제60조를 적용하지 아니한다",
              paragraph: 3,
              ref: "근로기준법#제18조③",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "db1390520c94",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            }
          ]
        }
      ],
      note: "4주 평균으로 판단"
    },
    {
      id: "weeklyHoliday.paidHours",
      label: "주휴 시간 계산",
      category: "wage",
      unit: "식",
      check: "A9",
      usedIn: [
        "08"
      ],
      values: [
        {
          value: {
            formula: "min(weeklyHours,40) / 40 * 8",
            condition: "1주 소정근로일 개근"
          },
          effectiveFrom: "2018-06-29",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법 시행령",
              article: "제30조",
              quote: "1주 동안의 소정근로일을 개근한 자에게 주어야 한다",
              paragraph: 1,
              ref: "근로기준법 시행령#제30조①",
              check: {
                ok: true,
                versionFrom: "2025-10-23",
                versionStatus: "current",
                hash: "9cfcc3a721fa",
                lawEffective: "2025-10-23",
                lawNumber: "대통령령 제35436호"
              }
            },
            {
              type: "law",
              law: "근로기준법 시행령",
              quote: "4주 동안의 소정근로시간을 그 기간의 통상 근로자의 총 소정근로일 수로 나눈 시간 수",
              appendix: "[별표 2]",
              ref: "근로기준법 시행령#별표2",
              check: {
                ok: true,
                appendixHash: "c05ee3619967",
                lawEffective: "2025-10-23",
                lawNumber: "대통령령 제35436호"
              }
            }
          ]
        }
      ],
      note: "통상 근로자 주 5일 기준일 때 별표 2 식과 같아요. 퇴사하는 주의 주휴수당은 전문가와 확인해 주세요."
    },
    {
      id: "premium.overtime",
      label: "연장근로 가산율",
      category: "wage",
      unit: "비율",
      check: "A12",
      usedIn: [
        "08"
      ],
      values: [
        {
          value: 0.5,
          effectiveFrom: "2018-03-20",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제56조",
              quote: "통상임금의 100분의 50 이상을 가산",
              paragraph: 1,
              ref: "근로기준법#제56조①",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "61610c620b7d",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            }
          ]
        }
      ],
      appliesTo: {
        minEmployees: 5
      }
    },
    {
      id: "premium.night",
      label: "야간근로 가산율 (22:00~06:00)",
      category: "wage",
      unit: "비율",
      check: "A12",
      usedIn: [
        "08"
      ],
      values: [
        {
          value: {
            rate: 0.5,
            start: "22:00",
            end: "06:00"
          },
          effectiveFrom: "2018-03-20",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제56조",
              quote: "오후 10시부터 다음 날 오전 6시 사이의 근로",
              paragraph: 3,
              ref: "근로기준법#제56조③",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "61610c620b7d",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            }
          ]
        }
      ],
      appliesTo: {
        minEmployees: 5
      }
    },
    {
      id: "premium.holiday",
      label: "휴일근로 가산율",
      category: "wage",
      unit: "비율",
      check: "A12",
      usedIn: [
        "08"
      ],
      values: [
        {
          value: {
            within8h: 0.5,
            over8h: 1
          },
          effectiveFrom: "2018-03-20",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제56조",
              quote: "8시간을 초과한 휴일근로: 통상임금의 100분의 100",
              paragraph: 2,
              ref: "근로기준법#제56조②",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "61610c620b7d",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            }
          ]
        }
      ],
      appliesTo: {
        minEmployees: 5
      }
    },
    {
      id: "workHours.limits",
      label: "법정 근로시간과 연장 한도",
      category: "work",
      unit: "시간",
      check: "C7",
      usedIn: [
        "12",
        "13"
      ],
      values: [
        {
          value: {
            weekly: 40,
            daily: 8,
            overtimeWeeklyMax: 12
          },
          effectiveFrom: "2012-02-01",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제50조",
              quote: "40시간을 초과할 수 없다",
              paragraph: 1,
              ref: "근로기준법#제50조①",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "9ec6972a140f",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제50조",
              quote: "8시간을 초과할 수 없다",
              paragraph: 2,
              ref: "근로기준법#제50조②",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "9ec6972a140f",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제53조",
              quote: "1주 간에 12시간을 한도로",
              paragraph: 1,
              ref: "근로기준법#제53조①",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "1ec8442d743f",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            }
          ]
        }
      ],
      appliesTo: {
        minEmployees: 5
      },
      note: "1~4명은 제50·53조 미적용(시행령 별표 1). 위험 점검에서 '법적 의무 아님·권장'."
    },
    {
      id: "break.minimum",
      label: "휴게시간",
      category: "work",
      unit: "분",
      check: "B18",
      usedIn: [
        "12",
        "13"
      ],
      values: [
        {
          value: {
            per4h: 30,
            per8h: 60,
            waiver4hOnRequest: false
          },
          effectiveFrom: "2026-10-08",
          effectiveTo: "2026-12-09",
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제54조",
              quote: "4시간인 경우에는 30분 이상, 8시간인 경우에는 1시간 이상",
              paragraph: 1,
              ref: "근로기준법#제54조①",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "f6370c40748f",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            }
          ]
        },
        {
          value: {
            per4h: 30,
            per8h: 60,
            waiver4hOnRequest: true
          },
          effectiveFrom: "2026-12-10",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제54조",
              quote: "근로자가 휴게시간을 이용하지 아니할 것을 명시적으로 요청한 때에는 그러하지 아니하다",
              paragraph: 1,
              ref: "근로기준법#제54조①",
              check: {
                ok: true,
                versionFrom: "2026-12-10",
                versionStatus: "scheduled",
                hash: "1d67cbf4cb29",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            }
          ]
        }
      ],
      note: "1~4명에도 적용(별표 1 제4장 제54조)."
    },
    {
      id: "minor.limits",
      label: "18세 미만 근로시간·취직인허증",
      category: "work",
      unit: "시간",
      check: "B19",
      usedIn: [
        "08",
        "12",
        "13"
      ],
      values: [
        {
          value: {
            daily: 7,
            weekly: 35,
            extraDaily: 1,
            extraWeekly: 5,
            permitUnderAge: 15
          },
          effectiveFrom: "2020-05-26",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제69조",
              quote: "1일에 7시간, 1주에 35시간을 초과하지 못한다",
              ref: "근로기준법#제69조",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "59851fb000a3",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제64조",
              quote: "15세 미만인 사람",
              paragraph: 1,
              ref: "근로기준법#제64조①",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "2db246b664d2",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            }
          ]
        }
      ]
    },
    {
      id: "annualLeave.accrual",
      label: "연차 발생",
      category: "leave",
      unit: "일",
      check: "B16",
      usedIn: [
        "13"
      ],
      values: [
        {
          value: {
            firstYearPerMonth: 1,
            base: 15,
            attendanceRate: 0.8,
            plusEvery2Years: 1,
            max: 25,
            splitHourly: false
          },
          effectiveFrom: "2018-05-29",
          effectiveTo: "2027-06-09",
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제60조",
              quote: "80퍼센트 이상 출근한 근로자에게 15일의 유급휴가",
              paragraph: 1,
              ref: "근로기준법#제60조①",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "07f737d62a35",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제60조",
              quote: "1개월 개근 시 1일의 유급휴가",
              paragraph: 2,
              ref: "근로기준법#제60조②",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "07f737d62a35",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제60조",
              quote: "25일을 한도로",
              paragraph: 4,
              ref: "근로기준법#제60조④",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "07f737d62a35",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            }
          ]
        },
        {
          value: {
            firstYearPerMonth: 1,
            base: 15,
            attendanceRate: 0.8,
            plusEvery2Years: 1,
            max: 25,
            splitHourly: true,
            hourlyUnit: null
          },
          effectiveFrom: "2027-06-10",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제60조",
              quote: "대통령령으로 정하는 시간단위 및 일수의 범위에서 분할하여 청구한 때에는 이를 부여하여야 한다",
              paragraph: 5,
              ref: "근로기준법#제60조⑤",
              check: {
                ok: true,
                versionFrom: "2027-06-10",
                versionStatus: "scheduled",
                hash: "80c6ce914e7a",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            }
          ],
          note: "시간 단위 연차 범위는 시행령이 나오면 반영해요."
        }
      ],
      appliesTo: {
        minEmployees: 5
      }
    },
    {
      id: "annualLeave.partTime",
      label: "단시간근로자 연차 계산",
      category: "leave",
      unit: "식",
      check: "B16",
      usedIn: [
        "13"
      ],
      values: [
        {
          value: {
            formula: "fullTimeDays * partTimeHours / fullTimeHours * 8",
            roundUpHour: true
          },
          effectiveFrom: "2021-10-14",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법 시행령",
              quote: "1시간 미만은 1시간으로 본다",
              appendix: "[별표 2]",
              ref: "근로기준법 시행령#별표2",
              check: {
                ok: true,
                appendixHash: "c05ee3619967",
                lawEffective: "2025-10-23",
                lawNumber: "대통령령 제35436호"
              }
            }
          ]
        }
      ],
      appliesTo: {
        minEmployees: 5
      }
    },
    {
      id: "annualLeave.changeTiming",
      label: "연차 시기 변경 조건",
      category: "leave",
      unit: "문구",
      check: "C5",
      usedIn: [
        "13"
      ],
      values: [
        {
          value: "사업 운영에 막대한 지장이 있는 경우",
          effectiveFrom: "2012-02-01",
          effectiveTo: "2027-06-09",
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제60조",
              quote: "사업 운영에 막대한 지장이 있는 경우",
              paragraph: 5,
              ref: "근로기준법#제60조⑤",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "07f737d62a35",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            }
          ]
        },
        {
          value: "사업 운영에 막대한 지장이 있는 경우",
          effectiveFrom: "2027-06-10",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제60조",
              quote: "사업 운영에 막대한 지장이 있는 경우",
              paragraph: 6,
              ref: "근로기준법#제60조⑥",
              check: {
                ok: true,
                versionFrom: "2027-06-10",
                versionStatus: "scheduled",
                hash: "80c6ce914e7a",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            }
          ]
        }
      ],
      appliesTo: {
        minEmployees: 5
      }
    },
    {
      id: "annualLeave.promotion",
      label: "연차 사용 촉진 시점",
      category: "leave",
      unit: "개월·일",
      check: "B17",
      usedIn: [
        "11",
        "13"
      ],
      values: [
        {
          value: {
            overOneYear: {
              notifyMonthsBefore: 6,
              notifyWindowDays: 10,
              designateMonthsBefore: 2
            },
            underOneYear: {
              notifyMonthsBefore: 3,
              notifyWindowDays: 10,
              designateMonthsBefore: 1,
              lateNotifyMonthsBefore: 1,
              lateNotifyWindowDays: 5,
              lateDesignateDaysBefore: 10
            }
          },
          effectiveFrom: "2020-03-31",
          effectiveTo: "2027-06-09",
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제61조",
              quote: "끝나기 6개월 전을 기준으로 10일 이내에",
              paragraph: 1,
              ref: "근로기준법#제61조①",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "6267269a45c0",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제61조",
              quote: "끝나기 2개월 전까지",
              paragraph: 1,
              ref: "근로기준법#제61조①",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "6267269a45c0",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제61조",
              quote: "최초 1년의 근로기간이 끝나기 3개월 전을 기준으로 10일 이내에",
              paragraph: 2,
              ref: "근로기준법#제61조②",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "6267269a45c0",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            }
          ]
        },
        {
          value: {
            overOneYear: {
              notifyMonthsBefore: 6,
              notifyWindowDays: 10,
              designateMonthsBefore: 2
            },
            underOneYear: {
              notifyMonthsBefore: 3,
              notifyWindowDays: 10,
              designateMonthsBefore: 1,
              lateNotifyMonthsBefore: 1,
              lateNotifyWindowDays: 5,
              lateDesignateDaysBefore: 10
            }
          },
          effectiveFrom: "2027-06-10",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-10",
          verifiedBy: "Claude (법제처 OPEN API 원문 대조)",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제61조",
              quote: "끝나기 6개월 전을 기준으로 10일 이내에",
              paragraph: 1,
              ref: "근로기준법#제61조①",
              check: {
                ok: true,
                versionFrom: "2027-06-10",
                versionStatus: "scheduled",
                lawEffective: "2027-06-10",
                lawNumber: "법률 제21784호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제61조",
              quote: "끝나기 2개월 전까지",
              paragraph: 1,
              ref: "근로기준법#제61조①",
              check: {
                ok: true,
                versionFrom: "2027-06-10",
                versionStatus: "scheduled",
                lawEffective: "2027-06-10",
                lawNumber: "법률 제21784호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제61조",
              quote: "최초 1년의 근로기간이 끝나기 3개월 전을 기준으로 10일 이내에",
              paragraph: 2,
              ref: "근로기준법#제61조②",
              check: {
                ok: true,
                versionFrom: "2027-06-10",
                versionStatus: "scheduled",
                lawEffective: "2027-06-10",
                lawNumber: "법률 제21784호"
              }
            }
          ],
          note: "2027-06-10 시행 근로기준법 개정(법률 제21784호)으로 제60조에 항이 하나 더해져, 촉진 대상 휴가의 소멸 조항이 제60조제7항에서 제8항으로 바뀜. 촉구·지정 시점(6개월·10일·2개월, 1년 미만 3개월·1개월)은 같음."
        }
      ],
      appliesTo: {
        minEmployees: 5
      }
    },
    {
      id: "scope.under5.appliedArticles",
      label: "1~4명 사업장에 적용되는 근로기준법 조문",
      category: "scope",
      unit: "목록",
      check: "B6",
      usedIn: [
        "07",
        "08",
        "12",
        "13"
      ],
      values: [
        {
          value: {
            ch1: "제1조~제13조",
            ch2: [
              "제15조",
              "제17조",
              "제18조",
              "제19조①",
              "제20조~제22조",
              "제23조②",
              "제26조",
              "제35조~제42조"
            ],
            ch3: [
              "제43조~제45조",
              "제47조~제49조"
            ],
            ch4: [
              "제54조",
              "제55조①",
              "제63조"
            ],
            ch5: [
              "제64조",
              "제65조①③",
              "제66조~제69조",
              "제70조②③",
              "제71조",
              "제72조",
              "제74조"
            ],
            ch6: [
              "제76조"
            ],
            ch8: [
              "제78조~제92조"
            ],
            ch11: [
              "제101조~제106조"
            ],
            ch12: [
              "제107조~제116조"
            ]
          },
          effectiveFrom: "2018-06-29",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법 시행령",
              quote: "제54조, 제55조제1항, 제63조",
              appendix: "[별표 1]",
              ref: "근로기준법 시행령#별표1",
              check: {
                ok: true,
                appendixHash: "3e3e47856ffa",
                lawEffective: "2025-10-23",
                lawNumber: "대통령령 제35436호"
              }
            },
            {
              type: "law",
              law: "근로기준법 시행령",
              quote: "제15조, 제17조, 제18조, 제19조제1항, 제20조부터 제22조까지의 규정, 제23조제2항, 제26조, 제35조부터 제42조까지의 규정",
              appendix: "[별표 1]",
              ref: "근로기준법 시행령#별표1",
              check: {
                ok: true,
                appendixHash: "3e3e47856ffa",
                lawEffective: "2025-10-23",
                lawNumber: "대통령령 제35436호"
              }
            }
          ]
        }
      ],
      note: "연장·야간·휴일 가산(제56조), 공휴일 유급(제55조②), 연차(제60조), 해고 서면통지(제27조), 괴롭힘(제76조의2·3), 법령 게시(제14조)는 미적용."
    },
    {
      id: "scope.headcount",
      label: "상시근로자 수 산정",
      category: "scope",
      unit: "식",
      check: "B5",
      usedIn: [
        "06"
      ],
      values: [
        {
          value: {
            formula: "1개월 연인원 / 가동일수",
            underHalfRule: true,
            annualLeaveBasis: "1년간 월 단위",
            familyOnlyExempt: "동거하는 친족만"
          },
          effectiveFrom: "2018-06-29",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법 시행령",
              article: "제7조의2",
              quote: "2분의 1 미만인 경우",
              paragraph: 2,
              ref: "근로기준법 시행령#제7조의2②",
              check: {
                ok: true,
                versionFrom: "2025-10-23",
                versionStatus: "current",
                hash: "455457c5fe2f",
                lawEffective: "2025-10-23",
                lawNumber: "대통령령 제35436호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제11조",
              quote: "동거하는 친족만을 사용하는 사업 또는 사업장",
              paragraph: 1,
              ref: "근로기준법#제11조①",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "c91c047cde08",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            }
          ]
        }
      ]
    },
    {
      id: "dismissal.notice",
      label: "해고 예고",
      category: "end",
      unit: "일",
      check: "C11",
      usedIn: [
        "11"
      ],
      values: [
        {
          value: {
            daysBefore: 30,
            payInLieuDays: 30,
            exemptUnderMonths: 3
          },
          effectiveFrom: "2019-01-15",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제26조",
              quote: "적어도 30일 전에 예고를 하여야 하고",
              ref: "근로기준법#제26조",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "6e4f7e5de31f",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제26조",
              quote: "계속 근로한 기간이 3개월 미만인 경우",
              ref: "근로기준법#제26조",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "6e4f7e5de31f",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            }
          ]
        }
      ],
      note: "1~4명에도 적용, 서면 통지(제27조)는 5명 이상"
    },
    {
      id: "records.retentionYears",
      label: "근로계약 관련 서류 보존",
      category: "docs",
      unit: "년",
      check: "B12",
      usedIn: [
        "07"
      ],
      values: [
        {
          value: {
            years: 3,
            items: [
              "근로자 명부",
              "근로계약서",
              "임금대장",
              "임금 결정·지급 서류",
              "고용·해고·퇴직 서류",
              "승급·감급 서류",
              "휴가 서류",
              "서면 합의 서류",
              "연소자 증명 서류"
            ],
            wageStatement: "권장"
          },
          effectiveFrom: "2021-03-30",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제42조",
              quote: "3년간 보존하여야 한다",
              ref: "근로기준법#제42조",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "608eabddd7d5",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법 시행령",
              article: "제22조",
              quote: "임금대장",
              paragraph: 1,
              ref: "근로기준법 시행령#제22조①",
              check: {
                ok: true,
                versionFrom: "2025-10-23",
                versionStatus: "current",
                hash: "f3273bbc6d7f",
                lawEffective: "2025-10-23",
                lawNumber: "대통령령 제35436호"
              }
            }
          ]
        }
      ]
    },
    {
      id: "records.rosterException",
      label: "근로자 명부 작성 예외",
      category: "docs",
      unit: "일",
      check: "B7",
      usedIn: [
        "07",
        "11"
      ],
      values: [
        {
          value: {
            dailyWorkerUnderDays: 30
          },
          effectiveFrom: "2007-06-29",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법 시행령",
              article: "제21조",
              quote: "사용기간이 30일 미만인 일용근로자",
              ref: "근로기준법 시행령#제21조",
              check: {
                ok: true,
                versionFrom: "2025-10-23",
                versionStatus: "current",
                hash: "506821458085",
                lawEffective: "2025-10-23",
                lawNumber: "대통령령 제35436호"
              }
            }
          ]
        }
      ]
    },
    {
      id: "wageStatement.electronic",
      label: "임금명세서 전자 교부",
      category: "docs",
      unit: "문구",
      check: "B22",
      usedIn: [
        "08",
        "17"
      ],
      values: [
        {
          value: "서면(전자문서를 포함한다)",
          effectiveFrom: "2021-11-19",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제48조",
              quote: "전자문서",
              paragraph: 2,
              ref: "근로기준법#제48조②",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "29f6eefca711",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            }
          ]
        }
      ]
    },
    {
      id: "severance.basic",
      label: "퇴직금",
      category: "end",
      unit: "식",
      check: "A11",
      usedIn: [
        "10"
      ],
      values: [
        {
          value: {
            daysPerYear: 30,
            minServiceYears: 1,
            minWeeklyHours: 15,
            paymentDays: 14,
            averageWage: "3개월 임금 총액 / 총일수, 통상임금보다 적으면 통상임금"
          },
          effectiveFrom: "2021-04-13",
          effectiveTo: null,
          status: "partial",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "퇴직급여법",
              article: "제8조",
              quote: "계속근로기간 1년에 대하여 30일분 이상의 평균임금",
              paragraph: 1,
              ref: "퇴직급여법#제8조①",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                hash: "e8f3fbb26645",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21475호"
              }
            },
            {
              type: "law",
              law: "퇴직급여법",
              article: "제4조",
              quote: "계속근로기간이 1년 미만인 근로자",
              paragraph: 1,
              ref: "퇴직급여법#제4조①",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                hash: "524a9f6944c0",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21475호"
              }
            },
            {
              type: "law",
              law: "퇴직급여법",
              article: "제9조",
              quote: "14일 이내에 퇴직금을 지급하여야 한다",
              paragraph: 1,
              ref: "퇴직급여법#제9조①",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                hash: "583f5b317f58",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21475호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제2조",
              quote: "통상임금액을 평균임금으로 한다",
              paragraph: 2,
              ref: "근로기준법#제2조②",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "4967494b65cf",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            }
          ],
          note: "상여·연차수당의 3/12 가산과 일할 계산은 법령에 정해져 있지 않아 전문가 확인이 필요해요."
        }
      ]
    },
    {
      id: "insurance.pension.rate",
      label: "국민연금 보험료율 (근로자·사용자 각각)",
      category: "insurance",
      unit: "비율",
      check: "A2",
      usedIn: [
        "10"
      ],
      values: [
        {
          value: 0.0475,
          effectiveFrom: "2026-01-01",
          effectiveTo: "2026-12-31",
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "국민연금법",
              article: "제4조",
              quote: "2026년은 1만분의 475",
              paragraph: 1,
              addendum: "20903",
              ref: "국민연금법#부칙(제20903호)제4조①",
              check: {
                ok: true,
                versionFrom: null,
                versionStatus: "current",
                hash: "a1fe03bf6c1b",
                lawEffective: "2026-10-20",
                lawNumber: "법률 제22096호"
              }
            }
          ]
        },
        {
          value: 0.05,
          effectiveFrom: "2027-01-01",
          effectiveTo: "2027-12-31",
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "국민연금법",
              article: "제4조",
              quote: "2027년은 1만분의 500",
              paragraph: 1,
              addendum: "20903",
              ref: "국민연금법#부칙(제20903호)제4조①",
              check: {
                ok: true,
                versionFrom: null,
                versionStatus: "current",
                hash: "a1fe03bf6c1b",
                lawEffective: "2026-10-20",
                lawNumber: "법률 제22096호"
              }
            }
          ]
        },
        {
          value: 0.0525,
          effectiveFrom: "2028-01-01",
          effectiveTo: "2028-12-31",
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "국민연금법",
              article: "제4조",
              quote: "2028년은 1만분의 525",
              paragraph: 1,
              addendum: "20903",
              ref: "국민연금법#부칙(제20903호)제4조①",
              check: {
                ok: true,
                versionFrom: null,
                versionStatus: "current",
                hash: "a1fe03bf6c1b",
                lawEffective: "2026-10-20",
                lawNumber: "법률 제22096호"
              }
            }
          ]
        }
      ]
    },
    {
      id: "insurance.pension.baseIncome",
      label: "국민연금 기준소득월액 하한·상한",
      category: "insurance",
      unit: "원",
      check: "A2",
      usedIn: [
        "10"
      ],
      values: [
        {
          value: {
            min: 41e4,
            max: 659e4,
            truncateUnder: 1e3
          },
          effectiveFrom: "2026-07-01",
          effectiveTo: "2027-06-30",
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "notice",
              ref: "보건복지부고시 제2026-31호",
              quote: "410천원",
              url: "https://www.law.go.kr/행정규칙/국민연금기준소득월액하한액과상한액",
              check: {
                ok: null,
                reason: "원본 파일 없음 (화면 확인)"
              }
            },
            {
              type: "law",
              law: "국민연금법 시행령",
              article: "제5조",
              quote: "천원 미만을 버린 금액",
              paragraph: 1,
              ref: "국민연금법 시행령#제5조①",
              check: {
                ok: true,
                versionFrom: "2026-01-01",
                versionStatus: "current",
                hash: "bcf9e0fc953d",
                lawEffective: "2026-01-01",
                lawNumber: "대통령령 제35602호"
              }
            },
            {
              type: "law",
              law: "국민연금법 시행령",
              article: "제5조",
              quote: "해당 연도 7월부터 다음 연도 6월까지",
              paragraph: 4,
              ref: "국민연금법 시행령#제5조④",
              check: {
                ok: true,
                versionFrom: "2026-01-01",
                versionStatus: "current",
                hash: "bcf9e0fc953d",
                lawEffective: "2026-01-01",
                lawNumber: "대통령령 제35602호"
              }
            }
          ],
          note: "고시 본문은 국가법령정보센터 행정규칙 화면에서 볼 수 있어요."
        }
      ]
    },
    {
      id: "insurance.pension.age",
      label: "국민연금 사업장가입자 나이",
      category: "insurance",
      unit: "세",
      check: "B1",
      usedIn: [
        "10"
      ],
      values: [
        {
          value: {
            min: 18,
            maxExclusive: 60
          },
          effectiveFrom: "2026-01-01",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "국민연금법",
              article: "제8조",
              quote: "18세 이상 60세 미만",
              paragraph: 1,
              ref: "국민연금법#제8조①",
              check: {
                ok: true,
                versionFrom: "2026-10-20",
                versionStatus: "current",
                hash: "73357ad482a9",
                lawEffective: "2026-10-20",
                lawNumber: "법률 제22096호"
              }
            }
          ]
        }
      ]
    },
    {
      id: "insurance.health.rate",
      label: "건강보험료율 (합계, 근로자·사용자 반씩)",
      category: "insurance",
      unit: "비율",
      check: "A3",
      usedIn: [
        "10"
      ],
      values: [
        {
          value: 0.0719,
          effectiveFrom: "2026-01-01",
          effectiveTo: "2026-12-31",
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "국민건강보험법 시행령",
              article: "제44조",
              quote: "1만분의 719",
              paragraph: 1,
              ref: "국민건강보험법 시행령#제44조①",
              check: {
                ok: true,
                versionFrom: "2026-10-01",
                versionStatus: "current",
                hash: "dd6b160fdef9",
                lawEffective: "2026-10-01",
                lawNumber: "대통령령 제36675호"
              }
            }
          ]
        },
        {
          value: 0.0719,
          effectiveFrom: "2027-01-01",
          effectiveTo: "2027-12-31",
          status: "announced",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "press",
              ref: "보건복지부 보도자료 2026.9.8",
              url: "https://www.mohw.go.kr/board.es?mid=a10503000000&bid=0027&act=view&list_no=1491824",
              note: "건강보험정책심의위원회 2027년 7.19% 유지 의결",
              check: {
                ok: null,
                reason: "보도자료 (법령 개정 전)"
              }
            }
          ],
          note: "시행령 개정 전"
        }
      ]
    },
    {
      id: "insurance.ltc.rate",
      label: "장기요양보험료율 (소득 대비 합계)",
      category: "insurance",
      unit: "비율",
      check: "A3",
      usedIn: [
        "10"
      ],
      values: [
        {
          value: 9448e-6,
          effectiveFrom: "2026-01-01",
          effectiveTo: "2026-12-31",
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "노인장기요양보험법 시행령",
              article: "제4조",
              quote: "100만분의 9,448",
              ref: "노인장기요양보험법 시행령#제4조",
              check: {
                ok: true,
                versionFrom: "2026-05-12",
                versionStatus: "current",
                hash: "887b4aeebd1a",
                lawEffective: "2026-05-12",
                lawNumber: "대통령령 제36325호"
              }
            }
          ]
        },
        {
          value: 9994e-6,
          effectiveFrom: "2027-01-01",
          effectiveTo: "2027-12-31",
          status: "announced",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "press",
              ref: "보건복지부 보도자료 2026.10.30",
              url: "https://www.mohw.go.kr/board.es?mid=a10503000000&bid=0027&act=view&list_no=1492396",
              note: "장기요양위원회 2027년 0.9994% 의결",
              check: {
                ok: null,
                reason: "보도자료 (법령 개정 전)"
              }
            }
          ],
          note: "시행령 개정 전"
        }
      ]
    },
    {
      id: "insurance.employment.unemploymentRate",
      label: "고용보험 실업급여 보험료율 (합계, 반씩)",
      category: "insurance",
      unit: "비율",
      check: "A4",
      usedIn: [
        "10"
      ],
      values: [
        {
          value: 0.018,
          effectiveFrom: "2022-07-01",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "징수법 시행령",
              article: "제12조",
              quote: "실업급여의 보험료율: 1천분의 18",
              paragraph: 1,
              ref: "징수법 시행령#제12조①",
              check: {
                ok: true,
                versionFrom: "2025-12-23",
                versionStatus: "current",
                hash: "46cdc42f7706",
                lawEffective: "2025-12-23",
                lawNumber: "대통령령 제35935호"
              }
            }
          ]
        }
      ],
      note: "2027년 2.0%안은 시행령 개정 전이라 아직 반영하지 않았어요."
    },
    {
      id: "insurance.employment.stabilityRate",
      label: "고용안정·직업능력개발 보험료율 (사용자)",
      category: "insurance",
      unit: "비율",
      check: "A4",
      usedIn: [
        "10"
      ],
      values: [
        {
          value: {
            under150: 25e-4
          },
          effectiveFrom: "2013-07-01",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "징수법 시행령",
              article: "제12조",
              quote: "상시근로자수가 150명 미만인 사업주의 사업: 1만분의 25",
              paragraph: 1,
              ref: "징수법 시행령#제12조①",
              check: {
                ok: true,
                versionFrom: "2025-12-23",
                versionStatus: "current",
                hash: "46cdc42f7706",
                lawEffective: "2025-12-23",
                lawNumber: "대통령령 제35935호"
              }
            }
          ]
        }
      ]
    },
    {
      id: "insurance.industrial.rate",
      label: "산재보험료율 (음식·숙박·도소매)",
      category: "insurance",
      unit: "비율",
      check: "A5",
      usedIn: [
        "10"
      ],
      values: [
        {
          value: {
            business: 8e-3,
            commute: 6e-4,
            total: 86e-4
          },
          effectiveFrom: "2026-01-01",
          effectiveTo: "2026-12-31",
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "notice",
              ref: "고용노동부고시 제2025-91호 별지",
              quote: "8",
              file: "[별지] 2026년도 사업종류별 산재보험료율(2026년도 사업종류별 산재보험료율).pdf",
              url: "https://www.moel.go.kr/info/lawinfo/instruction/view.do?bbs_seq=20251201757",
              check: {
                ok: true
              }
            }
          ],
          note: "전액 사용자. 2027년 고시는 12월 말 예정"
        }
      ]
    },
    {
      id: "insurance.employment.eligibility",
      label: "고용보험 적용 제외 기준",
      category: "insurance",
      unit: "조건",
      check: "B1",
      usedIn: [
        "10"
      ],
      values: [
        {
          value: {
            excludeIf: "월 60시간 미만 또는 주 15시간 미만",
            except: [
              "3개월 이상 계속 근로",
              "일용근로자"
            ]
          },
          effectiveFrom: "2023-06-27",
          effectiveTo: "2026-12-31",
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "고용보험법 시행령",
              article: "제3조",
              quote: "1개월간 소정근로시간이 60시간 미만이거나 1주간의 소정근로시간이 15시간 미만인 근로자",
              paragraph: 1,
              ref: "고용보험법 시행령#제3조①",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                hash: "bd25a2559b49",
                lawEffective: "2026-09-18",
                lawNumber: "대통령령 제36588호"
              }
            }
          ]
        },
        {
          value: {
            excludeIf: "보수가 대통령령 소득기준 미만",
            incomeThreshold: null,
            except: [
              "일용근로자",
              "3개월 이상 계속 근로",
              "둘 이상 사업 합산 신청"
            ]
          },
          effectiveFrom: "2027-01-01",
          effectiveTo: null,
          status: "pending",
          verifiedAt: null,
          verifiedBy: null,
          sources: [
            {
              type: "law",
              law: "고용보험법",
              article: "제10조",
              quote: "보수가 대통령령으로 정하는 소득 기준",
              paragraph: 1,
              ref: "고용보험법#제10조①",
              check: {
                ok: true,
                versionFrom: "2027-01-01",
                versionStatus: "scheduled",
                hash: "4817e2bf8d23",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21473호"
              }
            }
          ],
          note: "소득기준 금액은 시행령이 정해지면 반영해요 (입법예고안의 월 80만 원은 쓰지 않아요)."
        }
      ]
    },
    {
      id: "insurance.employment.age65",
      label: "65세 이후 신규 고용 시 실업급여 미적용",
      category: "insurance",
      unit: "세",
      check: "B2",
      usedIn: [
        "10"
      ],
      values: [
        {
          value: 65,
          effectiveFrom: "2019-01-15",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "고용보험법",
              article: "제10조",
              quote: "65세 이후에 고용",
              paragraph: 2,
              ref: "고용보험법#제10조②",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                hash: "3cf44b1c6bcc",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21473호"
              }
            }
          ]
        }
      ]
    },
    {
      id: "insurance.reportDeadline",
      label: "4대보험 취득·상실 신고 기한",
      category: "deadline",
      unit: "기한",
      check: "B3",
      usedIn: [
        "10",
        "11"
      ],
      values: [
        {
          value: {
            health: {
              days: 14,
              from: "취득·상실일"
            },
            pension: {
              rule: "다음 달 15일"
            },
            employment: {
              rule: "다음 달 15일"
            },
            industrial: {
              rule: "다음 달 15일"
            }
          },
          effectiveFrom: "2026-01-01",
          effectiveTo: "2026-12-31",
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "국민건강보험법",
              article: "제8조",
              quote: "자격을 취득한 날부터 14일 이내에",
              paragraph: 2,
              ref: "국민건강보험법#제8조②",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "ac1fc10e6b2c",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21522호"
              }
            },
            {
              type: "law",
              law: "국민건강보험법",
              article: "제10조",
              quote: "자격을 잃은 날부터 14일 이내에",
              paragraph: 2,
              ref: "국민건강보험법#제10조②",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "5537754c83f5",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21522호"
              }
            },
            {
              type: "law",
              law: "국민연금법 시행규칙",
              article: "제6조",
              quote: "다음 달 15일까지",
              paragraph: 1,
              ref: "국민연금법 시행규칙#제6조①",
              check: {
                ok: true,
                versionFrom: "2026-02-13",
                versionStatus: "current",
                hash: "35499c16796d",
                lawEffective: "2026-02-13",
                lawNumber: "보건복지부령 제1157호"
              }
            },
            {
              type: "law",
              law: "고용보험법 시행령",
              article: "제7조",
              quote: "다음 달 15일까지",
              paragraph: 1,
              ref: "고용보험법 시행령#제7조①",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                hash: "7697c44de3c7",
                lawEffective: "2026-09-18",
                lawNumber: "대통령령 제36588호"
              }
            },
            {
              type: "law",
              law: "징수법",
              article: "제16조의10",
              quote: "다음 달 15일까지",
              paragraph: 3,
              ref: "징수법#제16조의10③",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "22e0c717c793",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21532호"
              }
            }
          ]
        },
        {
          value: {
            health: {
              days: 14,
              from: "취득·상실일"
            },
            pension: {
              rule: "다음 달 15일"
            },
            employment: {
              rule: "다음 달 15일"
            },
            industrial: {
              rule: "다음 달 15일"
            }
          },
          effectiveFrom: "2027-01-01",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-10",
          verifiedBy: "Claude (법제처 OPEN API 원문 대조)",
          sources: [
            {
              type: "law",
              law: "국민건강보험법",
              article: "제8조",
              quote: "자격을 취득한 날부터 14일 이내에",
              paragraph: 2,
              ref: "국민건강보험법#제8조②",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "ac1fc10e6b2c",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21522호"
              }
            },
            {
              type: "law",
              law: "국민건강보험법",
              article: "제10조",
              quote: "자격을 잃은 날부터 14일 이내에",
              paragraph: 2,
              ref: "국민건강보험법#제10조②",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                hash: "5537754c83f5",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21522호"
              }
            },
            {
              type: "law",
              law: "국민연금법 시행규칙",
              article: "제6조",
              quote: "다음 달 15일까지",
              paragraph: 1,
              ref: "국민연금법 시행규칙#제6조①",
              check: {
                ok: true,
                versionFrom: "2026-02-13",
                versionStatus: "current",
                hash: "35499c16796d",
                lawEffective: "2026-02-13",
                lawNumber: "보건복지부령 제1157호"
              }
            },
            {
              type: "law",
              law: "고용보험법 시행령",
              article: "제7조",
              quote: "다음 달 15일까지",
              paragraph: 1,
              ref: "고용보험법 시행령#제7조①",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                hash: "7697c44de3c7",
                lawEffective: "2026-09-18",
                lawNumber: "대통령령 제36588호"
              }
            },
            {
              type: "law",
              law: "징수법",
              article: "제16조의10",
              quote: "다음 달 15일까지",
              paragraph: 3,
              ref: "징수법#제16조의10③",
              check: {
                ok: true,
                versionFrom: "2027-01-01",
                versionStatus: "scheduled",
                lawEffective: "2027-01-01",
                lawNumber: "법률 제21472호"
              }
            }
          ],
          note: "2027-01-01 시행 징수법 개정(법률 제21472호): 제16조의10이 '월 보수 등의 신고'로 바뀌어 사업주는 근로자의 월 보수·근로 내용을 매월 공단에 신고함(국세청에 소득자료를 내면 신고한 것으로 봄). 취득·상실 신고 기한(다음 달 15일)은 같고, 신고하지 않아도 되는 근로자 기준이 '월 60시간 미만'에서 고용보험법 제10조①2의 소득기준 미만으로 바뀜. 매월 신고의 기한·방법을 정할 징수법 시행령은 2026-11-10 현재 공포 전."
        }
      ],
      note: "2027.1.1부터 징수법 제16조의10이 '월 보수 등의 신고'(매월)로 바뀜. 취득·상실 기한(③④)은 같음."
    },
    {
      id: "foreignWorker.departureInsurance",
      label: "E-9 출국만기보험",
      category: "insurance",
      unit: "일",
      check: "B14",
      usedIn: [
        "10"
      ],
      values: [
        {
          value: {
            replacesSeverance: true,
            paymentDays: 14
          },
          effectiveFrom: "2025-10-01",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "외국인고용법",
              article: "제13조",
              quote: "퇴직금제도를 설정한 것으로 본다",
              paragraph: 2,
              ref: "외국인고용법#제13조②",
              check: {
                ok: true,
                versionFrom: "2025-10-01",
                versionStatus: "current",
                hash: "0bf17e45a274",
                lawEffective: "2025-10-01",
                lawNumber: "법률 제21065호"
              }
            },
            {
              type: "law",
              law: "외국인고용법",
              article: "제13조",
              quote: "출국한 때부터 14일",
              paragraph: 3,
              ref: "외국인고용법#제13조③",
              check: {
                ok: true,
                versionFrom: "2025-10-01",
                versionStatus: "current",
                hash: "0bf17e45a274",
                lawEffective: "2025-10-01",
                lawNumber: "법률 제21065호"
              }
            }
          ]
        }
      ]
    },
    {
      id: "healthCertificate",
      label: "보건증(건강진단) 주기",
      category: "docs",
      unit: "년",
      check: "B4",
      usedIn: [
        "07",
        "11"
      ],
      values: [
        {
          value: {
            everyYears: 1,
            windowDaysBeforeAfter: 30
          },
          effectiveFrom: "2026-09-29",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "건강진단규칙",
              article: "제2조",
              quote: "매 1년마다 건강진단을 받아야 한다",
              paragraph: 2,
              ref: "건강진단규칙#제2조②",
              check: {
                ok: true,
                versionFrom: "2026-09-29",
                versionStatus: "current",
                hash: "457f374fa8c3",
                lawEffective: "2026-09-29",
                lawNumber: "총리령 제2156호"
              }
            },
            {
              type: "law",
              law: "건강진단규칙",
              article: "제2조",
              quote: "유효기간은 1년",
              paragraph: 3,
              ref: "건강진단규칙#제2조③",
              check: {
                ok: true,
                versionFrom: "2026-09-29",
                versionStatus: "current",
                hash: "457f374fa8c3",
                lawEffective: "2026-09-29",
                lawNumber: "총리령 제2156호"
              }
            },
            {
              type: "law",
              law: "건강진단규칙",
              article: "제2조",
              quote: "만료일 전후 각각 30일 이내",
              paragraph: 4,
              ref: "건강진단규칙#제2조④",
              check: {
                ok: true,
                versionFrom: "2026-09-29",
                versionStatus: "current",
                hash: "457f374fa8c3",
                lawEffective: "2026-09-29",
                lawNumber: "총리령 제2156호"
              }
            }
          ]
        }
      ]
    },
    {
      id: "foodHygieneEducation",
      label: "식품위생교육 (영업자)",
      category: "docs",
      unit: "시간",
      check: "B11",
      usedIn: [
        "07"
      ],
      values: [
        {
          value: {
            hoursPerYear: 3,
            target: "영업자(종업원 아님)"
          },
          effectiveFrom: "2026-09-01",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "식품위생법 시행규칙",
              article: "제52조",
              quote: "영 제21조제1호부터 제9호까지의 영업자",
              paragraph: 1,
              ref: "식품위생법 시행규칙#제52조①",
              check: {
                ok: true,
                versionFrom: "2026-09-01",
                versionStatus: "current",
                hash: "1f405af85d24",
                lawEffective: "2026-09-01",
                lawNumber: "총리령 제2150호"
              }
            }
          ]
        }
      ]
    },
    {
      id: "sexualHarassmentEducation",
      label: "직장 내 성희롱 예방교육",
      category: "docs",
      unit: "회",
      check: "B10",
      usedIn: [
        "07"
      ],
      values: [
        {
          value: {
            perYear: 1,
            under10MayPostMaterials: true
          },
          effectiveFrom: "2026-09-18",
          effectiveTo: "2026-11-26",
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "남녀고용평등법 시행령",
              article: "제3조",
              quote: "연 1회 이상",
              paragraph: 1,
              ref: "남녀고용평등법 시행령#제3조①",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                hash: "080589a106ee",
                lawEffective: "2026-09-18",
                lawNumber: "대통령령 제36589호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법 시행령",
              article: "제3조",
              quote: "10명 미만",
              paragraph: 4,
              ref: "남녀고용평등법 시행령#제3조④",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                hash: "080589a106ee",
                lawEffective: "2026-09-18",
                lawNumber: "대통령령 제36589호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제13조",
              quote: "사업주 및 근로자는 제1항에 따른 성희롱 예방 교육을 받아야 한다",
              paragraph: 2,
              ref: "남녀고용평등법#제13조②",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            }
          ]
        },
        {
          value: {
            perYear: 1,
            under10MayPostMaterials: true
          },
          effectiveFrom: "2026-11-27",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-10",
          verifiedBy: "Claude (법제처 OPEN API 원문 대조)",
          sources: [
            {
              type: "law",
              law: "남녀고용평등법 시행령",
              article: "제3조",
              quote: "연 1회 이상",
              paragraph: 1,
              ref: "남녀고용평등법 시행령#제3조①",
              check: {
                ok: true,
                versionFrom: "2026-11-27",
                versionStatus: "scheduled",
                lawEffective: "2026-11-27",
                lawNumber: "대통령령 제36816호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법 시행령",
              article: "제3조",
              quote: "10명 미만",
              paragraph: 4,
              ref: "남녀고용평등법 시행령#제3조④",
              check: {
                ok: true,
                versionFrom: "2026-11-27",
                versionStatus: "scheduled",
                lawEffective: "2026-11-27",
                lawNumber: "대통령령 제36816호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법 시행령",
              article: "제3조",
              quote: "교육대상자 모두가 남성 또는 여성 중 어느 한 성(性)으로 구성된 사업",
              paragraph: 4,
              ref: "남녀고용평등법 시행령#제3조④",
              check: {
                ok: true,
                versionFrom: "2026-11-27",
                versionStatus: "scheduled",
                lawEffective: "2026-11-27",
                lawNumber: "대통령령 제36816호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제13조",
              quote: "사업주, 법인의 대표자, 상급자 또는 근로자는 제1항에 따른 성희롱 예방 교육을 받아야 한다",
              paragraph: 2,
              ref: "남녀고용평등법#제13조②",
              check: {
                ok: true,
                versionFrom: "2026-11-27",
                versionStatus: "scheduled",
                lawEffective: "2026-11-27",
                lawNumber: "법률 제21700호"
              }
            }
          ],
          note: "2026-11-27 시행: 교육을 받아야 하는 사람이 사업주·근로자에서 사업주·법인의 대표자·상급자·근로자로 넓어짐(법 제13조②, 법률 제21700호). 시행령(대통령령 제36816호)은 이들을 '교육대상자'로 부르고, 한 성(性)으로만 구성된 사업의 자료 게시 특례도 '교육대상자 모두' 기준으로 바뀜. 연 1회 이상·상시 10명 미만 자료 게시·배포 허용은 같음."
        }
      ]
    },
    {
      id: "fixedTerm.maxYears",
      label: "기간제 사용 기간",
      category: "docs",
      unit: "년",
      check: "B8",
      usedIn: [
        "07",
        "11"
      ],
      values: [
        {
          value: {
            years: 2,
            under5Applies: false
          },
          effectiveFrom: "2007-07-01",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "기간제법",
              article: "제4조",
              quote: "2년을 초과하지 아니하는 범위 안에서",
              paragraph: 1,
              ref: "기간제법#제4조①",
              check: {
                ok: true,
                versionFrom: "2021-05-18",
                versionStatus: "current",
                hash: "b499a2091947",
                lawEffective: "2021-05-18",
                lawNumber: "법률 제18177호"
              }
            },
            {
              type: "law",
              law: "기간제법 시행령",
              quote: "제17조",
              appendix: "[별표 1]",
              ref: "기간제법 시행령#별표1",
              check: {
                ok: true,
                appendixHash: "64bdaae00f4f",
                lawEffective: "2021-04-08",
                lawNumber: "대통령령 제31611호"
              }
            }
          ]
        }
      ]
    },
    {
      id: "fixedTerm.writtenTerms",
      label: "기간제·단시간 서면 명시 사항",
      category: "docs",
      unit: "목록",
      check: "B8",
      usedIn: [
        "07"
      ],
      values: [
        {
          value: {
            all: [
              "계약기간",
              "근로시간·휴게",
              "임금 구성·계산·지급방법",
              "휴일·휴가",
              "장소·업무",
              "근로일·근로일별 근로시간(단시간)"
            ],
            under5: [
              "계약기간",
              "휴게",
              "임금 구성·계산·지급방법",
              "휴일",
              "장소·업무"
            ]
          },
          effectiveFrom: "2020-05-26",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "기간제법",
              article: "제17조",
              quote: "근로일 및 근로일별 근로시간",
              ref: "기간제법#제17조",
              check: {
                ok: true,
                versionFrom: "2021-05-18",
                versionStatus: "current",
                hash: "547bab94f3ff",
                lawEffective: "2021-05-18",
                lawNumber: "법률 제18177호"
              }
            },
            {
              type: "law",
              law: "기간제법 시행령",
              quote: "제17조제1호·제2호(휴게에 관한 사항에 한정한다)·제3호·제4호(휴일에 관한 사항에 한정한다)·제5호",
              appendix: "[별표 1]",
              ref: "기간제법 시행령#별표1",
              check: {
                ok: true,
                appendixHash: "64bdaae00f4f",
                lawEffective: "2021-04-08",
                lawNumber: "대통령령 제31611호"
              }
            }
          ]
        }
      ]
    },
    {
      id: "fixedTerm.partTimeOvertime",
      label: "단시간근로자 초과근로",
      category: "wage",
      unit: "비율",
      check: "B8",
      usedIn: [
        "08"
      ],
      values: [
        {
          value: {
            premium: 0.5,
            weeklyMax: 12,
            consentRequired: true
          },
          effectiveFrom: "2014-09-19",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "기간제법",
              article: "제6조",
              quote: "1주간에 12시간을 초과하여 근로하게 할 수 없다",
              paragraph: 1,
              ref: "기간제법#제6조①",
              check: {
                ok: true,
                versionFrom: "2021-05-18",
                versionStatus: "current",
                hash: "a78f172db55e",
                lawEffective: "2021-05-18",
                lawNumber: "법률 제18177호"
              }
            },
            {
              type: "law",
              law: "기간제법",
              article: "제6조",
              quote: "통상임금의 100분의 50 이상을 가산",
              paragraph: 3,
              ref: "기간제법#제6조③",
              check: {
                ok: true,
                versionFrom: "2021-05-18",
                versionStatus: "current",
                hash: "a78f172db55e",
                lawEffective: "2021-05-18",
                lawNumber: "법률 제18177호"
              }
            }
          ]
        }
      ],
      appliesTo: {
        minEmployees: 5
      },
      note: "1~4명은 기간제법 시행령 별표 1에 제6조가 없어 미적용"
    },
    {
      id: "holidays.legal",
      label: "유급 공휴일 근거 (5명 이상)",
      category: "calendar",
      unit: "목록",
      check: "B20",
      usedIn: [
        "08",
        "20"
      ],
      values: [
        {
          value: {
            source: "관공서의 공휴일에 관한 규정 제2조(일요일 제외) + 제3조 대체공휴일",
            includesLaborDay: true
          },
          effectiveFrom: "2026-05-11",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "근로기준법 시행령",
              article: "제30조",
              quote: "제2조 각 호(제1호는 제외한다)",
              paragraph: 2,
              ref: "근로기준법 시행령#제30조②",
              check: {
                ok: true,
                versionFrom: "2025-10-23",
                versionStatus: "current",
                hash: "9cfcc3a721fa",
                lawEffective: "2025-10-23",
                lawNumber: "대통령령 제35436호"
              }
            },
            {
              type: "law",
              law: "공휴일규정",
              article: "제2조",
              quote: "노동절(5월 1일)",
              ref: "공휴일규정#제2조",
              check: {
                ok: true,
                versionFrom: "2026-05-11",
                versionStatus: "current",
                hash: "a1c0e84bd722",
                lawEffective: "2026-05-11",
                lawNumber: "대통령령 제36290호"
              }
            }
          ]
        }
      ],
      appliesTo: {
        minEmployees: 5
      }
    },
    {
      id: "tax.mealAllowanceNonTaxable",
      label: "식대 비과세 한도",
      category: "tax",
      unit: "원/월",
      check: "A7",
      usedIn: [
        "08",
        "10"
      ],
      values: [
        {
          value: 2e5,
          effectiveFrom: "2023-01-01",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "소득세법",
              article: "제12조",
              quote: "20만원",
              ref: "소득세법#제12조",
              check: {
                ok: true,
                versionFrom: "2026-07-01",
                versionStatus: "current",
                hash: "138d36346761",
                lawEffective: "2026-07-01",
                lawNumber: "법률 제21221호"
              }
            }
          ]
        }
      ]
    },
    {
      id: "tax.dailyWorker",
      label: "일용근로자 원천징수",
      category: "tax",
      unit: "식",
      check: "A8",
      usedIn: [
        "08"
      ],
      values: [
        {
          value: {
            deductionPerDay: 15e4,
            rate: 0.06,
            taxCredit: 0.55
          },
          effectiveFrom: "2019-01-01",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-04",
          verifiedBy: "지원",
          sources: [
            {
              type: "law",
              law: "소득세법",
              article: "제47조",
              quote: "15만원",
              paragraph: 2,
              ref: "소득세법#제47조②",
              check: {
                ok: true,
                versionFrom: "2026-07-01",
                versionStatus: "current",
                hash: "01071484c8b1",
                lawEffective: "2026-07-01",
                lawNumber: "법률 제21221호"
              }
            },
            {
              type: "law",
              law: "소득세법",
              article: "제59조",
              quote: "100분의 55",
              paragraph: 3,
              ref: "소득세법#제59조③",
              check: {
                ok: true,
                versionFrom: "2026-07-01",
                versionStatus: "current",
                hash: "ad861c6bb9f6",
                lawEffective: "2026-07-01",
                lawNumber: "법률 제21221호"
              }
            },
            {
              type: "law",
              law: "소득세법",
              article: "제129조",
              quote: "일용근로자의 근로소득에 대해서는 100분의 6",
              paragraph: 1,
              ref: "소득세법#제129조①",
              check: {
                ok: true,
                versionFrom: "2026-07-01",
                versionStatus: "current",
                hash: "ff9559b35268",
                lawEffective: "2026-07-01",
                lawNumber: "법률 제21221호"
              }
            }
          ]
        }
      ]
    },
    {
      id: "leave.maternity",
      label: "출산전후휴가",
      category: "family",
      unit: "일",
      check: "D1",
      usedIn: [
        "16"
      ],
      values: [
        {
          value: {
            leaveDays: 90,
            prematureDays: 100,
            multipleDays: 120,
            afterBirthMinDays: 45,
            multipleAfterBirthMinDays: 60,
            paidDays: 60,
            multiplePaidDays: 75
          },
          effectiveFrom: "2025-02-23",
          effectiveTo: "2026-12-07",
          status: "verified",
          verifiedAt: "2026-11-11",
          verifiedBy: "Claude (국가법령정보센터 현행 원문 대조)",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제74조",
              quote: "90일(미숙아를 출산한 경우에는 100일, 한 번에 둘 이상 자녀를 임신한 경우에는 120일)의 출산전후휴가를 주어야 한다",
              paragraph: 1,
              ref: "근로기준법#제74조①",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제74조",
              quote: "출산 후에 45일(한 번에 둘 이상 자녀를 임신한 경우에는 60일) 이상이 되어야 하고",
              paragraph: 1,
              ref: "근로기준법#제74조①",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제74조",
              quote: "최초 60일(한 번에 둘 이상 자녀를 임신한 경우에는 75일)은 유급으로 한다",
              paragraph: 4,
              ref: "근로기준법#제74조④",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제18조",
              quote: "사업주가 지급한 것으로 본다",
              paragraph: 2,
              ref: "남녀고용평등법#제18조②",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제110조",
              quote: "2년 이하의 징역 또는 2천만원 이하의 벌금에 처한다",
              ref: "근로기준법#제110조",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            }
          ]
        },
        {
          value: {
            leaveDays: 90,
            prematureDays: 100,
            multipleDays: 120,
            afterBirthMinDays: 45,
            multipleAfterBirthMinDays: 60,
            paidDays: 60,
            multiplePaidDays: 75
          },
          effectiveFrom: "2026-12-08",
          effectiveTo: "2027-06-09",
          status: "verified",
          verifiedAt: "2026-11-20",
          verifiedBy: "Claude (법제처 OPEN API 원문 대조)",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제74조",
              quote: "90일(미숙아를 출산한 경우에는 100일, 한 번에 둘 이상 자녀를 임신한 경우에는 120일)의 출산전후휴가를 주어야 한다",
              paragraph: 1,
              ref: "근로기준법#제74조①",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제74조",
              quote: "출산 후에 45일(한 번에 둘 이상 자녀를 임신한 경우에는 60일) 이상이 되어야 하고",
              paragraph: 1,
              ref: "근로기준법#제74조①",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제74조",
              quote: "최초 60일(한 번에 둘 이상 자녀를 임신한 경우에는 75일)은 유급으로 한다",
              paragraph: 4,
              ref: "근로기준법#제74조④",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제18조",
              quote: "사업주가 지급한 것으로 본다",
              paragraph: 2,
              ref: "남녀고용평등법#제18조②",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제110조",
              quote: "2년 이하의 징역 또는 2천만원 이하의 벌금에 처한다",
              ref: "근로기준법#제110조",
              check: {
                ok: true,
                versionFrom: "2026-12-08",
                versionStatus: "scheduled",
                lawEffective: "2026-12-08",
                lawNumber: "법률 제21533호"
              }
            }
          ],
          note: "2026-12-08 시행 근로기준법(법률 제21533호): 벌칙 조문(제110조)의 대상 조문 표기만 정리됨(제104조제2항 → 제104조). 출산전후휴가 일수와 위반 벌칙(2년 이하 징역 또는 2천만원 이하 벌금)은 같음."
        },
        {
          value: {
            leaveDays: 90,
            prematureDays: 100,
            multipleDays: 120,
            afterBirthMinDays: 45,
            multipleAfterBirthMinDays: 60,
            paidDays: 60,
            multiplePaidDays: 75
          },
          effectiveFrom: "2027-06-10",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-20",
          verifiedBy: "Claude (법제처 OPEN API 원문 대조)",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제74조",
              quote: "90일(미숙아를 출산한 경우에는 100일, 한 번에 둘 이상 자녀를 임신한 경우에는 120일)의 출산전후휴가를 주어야 한다",
              paragraph: 1,
              ref: "근로기준법#제74조①",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제74조",
              quote: "출산 후에 45일(한 번에 둘 이상 자녀를 임신한 경우에는 60일) 이상이 되어야 하고",
              paragraph: 1,
              ref: "근로기준법#제74조①",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제74조",
              quote: "최초 60일(한 번에 둘 이상 자녀를 임신한 경우에는 75일)은 유급으로 한다",
              paragraph: 4,
              ref: "근로기준법#제74조④",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제18조",
              quote: "사업주가 지급한 것으로 본다",
              paragraph: 2,
              ref: "남녀고용평등법#제18조②",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제110조",
              quote: "2년 이하의 징역 또는 2천만원 이하의 벌금에 처한다",
              ref: "근로기준법#제110조",
              check: {
                ok: true,
                versionFrom: "2027-06-10",
                versionStatus: "scheduled",
                lawEffective: "2027-06-10",
                lawNumber: "법률 제21784호"
              }
            }
          ],
          note: "2027-06-10 시행 근로기준법 개정(법률 제21784호): 제60조에 항이 하나 더해져 제110조 대상이 제60조제4항부터 제6항까지로 바뀜. 출산전후휴가 일수와 위반 벌칙은 같음."
        }
      ],
      note: "1~4명 사업장도 적용돼요(근로기준법 시행령 별표 1). 고용보험에서 출산전후휴가 급여가 나오면 그 금액만큼은 사장님이 준 것으로 봐요. 소규모 사업장(우선지원 대상기업)은 90일 전체가 고용보험 지원 대상이에요(상한액 있음, 직원이 신청하고 사장님은 확인서를 내요). 휴가를 주지 않으면 2년 이하 징역 또는 2천만원 이하 벌금(근로기준법 제110조)."
    },
    {
      id: "leave.spouseBirth",
      label: "배우자 출산전후휴가",
      category: "family",
      unit: "일",
      check: "D2",
      usedIn: [
        "16"
      ],
      values: [
        {
          value: {
            leaveDays: 20,
            paid: true,
            usableFromDaysBefore: 50,
            usableWithinDaysAfter: 120,
            splitTimes: 3
          },
          effectiveFrom: "2026-09-18",
          effectiveTo: "2026-11-26",
          status: "verified",
          verifiedAt: "2026-11-11",
          verifiedBy: "Claude (국가법령정보센터 현행 원문 대조)",
          sources: [
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제18조의2",
              quote: "20일의 휴가를 주어야 한다. 이 경우 사용한 휴가기간은 유급으로 한다",
              paragraph: 1,
              ref: "남녀고용평등법#제18조의2①",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제18조의2",
              quote: "출산예정일 50일 전부터 사용할 수 있고, 배우자가 출산한 날부터 120일이 지나면 사용할 수 없다",
              paragraph: 3,
              ref: "남녀고용평등법#제18조의2③",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제18조의2",
              quote: "3회에 한정하여 나누어 사용할 수 있다",
              paragraph: 4,
              ref: "남녀고용평등법#제18조의2④",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제39조",
              quote: "500만원 이하의 과태료를 부과한다",
              paragraph: 3,
              ref: "남녀고용평등법#제39조③",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            }
          ]
        },
        {
          value: {
            leaveDays: 20,
            paid: true,
            usableFromDaysBefore: 50,
            usableWithinDaysAfter: 120,
            splitTimes: 3
          },
          effectiveFrom: "2026-11-27",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-20",
          verifiedBy: "Claude (법제처 OPEN API 원문 대조)",
          sources: [
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제18조의2",
              quote: "20일의 휴가를 주어야 한다. 이 경우 사용한 휴가기간은 유급으로 한다",
              paragraph: 1,
              ref: "남녀고용평등법#제18조의2①",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제18조의2",
              quote: "출산예정일 50일 전부터 사용할 수 있고, 배우자가 출산한 날부터 120일이 지나면 사용할 수 없다",
              paragraph: 3,
              ref: "남녀고용평등법#제18조의2③",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제18조의2",
              quote: "3회에 한정하여 나누어 사용할 수 있다",
              paragraph: 4,
              ref: "남녀고용평등법#제18조의2④",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제39조",
              quote: "500만원 이하의 과태료를 부과한다",
              paragraph: 3,
              ref: "남녀고용평등법#제39조③",
              check: {
                ok: true,
                versionFrom: "2026-11-27",
                versionStatus: "scheduled",
                lawEffective: "2026-11-27",
                lawNumber: "법률 제21700호"
              }
            }
          ],
          note: "2026-11-27 시행 남녀고용평등법 개정(법률 제21700호): 제39조②의 직장 내 성희롱 과태료 대상이 법인의 대표자, 사업주·대표자의 친족인 상급자·근로자까지 넓어짐. 배우자 출산휴가 일수와 휴가를 주지 않을 때 과태료(500만원 이하)는 같음."
        }
      ],
      note: "1~4명 사업장도 적용돼요(동거하는 친족만 일하는 사업은 제외, 남녀고용평등법 시행령 제2조). 소규모 사업장(우선지원 대상기업)은 휴가 급여를 고용보험에서 지원받을 수 있어요(상한액 있음). 휴가를 주지 않거나 무급으로 하면 500만원 이하 과태료(남녀고용평등법 제39조③)."
    },
    {
      id: "leave.parental",
      label: "육아휴직",
      category: "family",
      unit: "개월",
      check: "D3",
      usedIn: [
        "16"
      ],
      values: [
        {
          value: {
            child: "만 8세 이하 또는 초등학교 2학년 이하 자녀",
            maxMonths: 12,
            extraMonths: 6,
            refuseUnderMonths: 6
          },
          effectiveFrom: "2026-09-18",
          effectiveTo: "2026-11-26",
          status: "verified",
          verifiedAt: "2026-11-11",
          verifiedBy: "Claude (국가법령정보센터 현행 원문 대조)",
          sources: [
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제19조",
              quote: "만 8세 이하 또는 초등학교 2학년 이하의 자녀",
              paragraph: 1,
              ref: "남녀고용평등법#제19조①",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제19조",
              quote: "육아휴직의 기간은 1년 이내로 한다",
              paragraph: 2,
              ref: "남녀고용평등법#제19조②",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법 시행령",
              article: "제10조",
              quote: "계속 근로한 기간이 6개월 미만인 근로자가 신청한 경우",
              ref: "남녀고용평등법 시행령#제10조",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "대통령령 제36589호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제19조",
              quote: "6개월 이내에서 추가로 육아휴직을 사용할 수 있다",
              paragraph: 2,
              ref: "남녀고용평등법#제19조②",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제37조",
              quote: "500만원 이하의 벌금에 처한다",
              paragraph: 4,
              ref: "남녀고용평등법#제37조④",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            }
          ]
        },
        {
          value: {
            child: "만 8세 이하 또는 초등학교 2학년 이하 자녀",
            maxMonths: 12,
            extraMonths: 6,
            refuseUnderMonths: 6
          },
          effectiveFrom: "2026-11-27",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-20",
          verifiedBy: "Claude (법제처 OPEN API 원문 대조)",
          sources: [
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제19조",
              quote: "만 8세 이하 또는 초등학교 2학년 이하의 자녀",
              paragraph: 1,
              ref: "남녀고용평등법#제19조①",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제19조",
              quote: "육아휴직의 기간은 1년 이내로 한다",
              paragraph: 2,
              ref: "남녀고용평등법#제19조②",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법 시행령",
              article: "제10조",
              quote: "계속 근로한 기간이 6개월 미만인 근로자가 신청한 경우",
              ref: "남녀고용평등법 시행령#제10조",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "대통령령 제36589호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제19조",
              quote: "6개월 이내에서 추가로 육아휴직을 사용할 수 있다",
              paragraph: 2,
              ref: "남녀고용평등법#제19조②",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제37조",
              quote: "500만원 이하의 벌금에 처한다",
              paragraph: 4,
              ref: "남녀고용평등법#제37조④",
              check: {
                ok: true,
                versionFrom: "2026-11-27",
                versionStatus: "scheduled",
                lawEffective: "2026-11-27",
                lawNumber: "법률 제21700호"
              }
            }
          ],
          note: "2026-11-27 시행 남녀고용평등법 개정(법률 제21700호): 제37조②에 난임치료휴가를 이유로 한 불리한 처우 처벌이 더해짐. 육아휴직 대상·기간과 육아휴직을 허용하지 않을 때 벌칙(500만원 이하 벌금)은 같음."
        }
      ],
      note: "1~4명 사업장도 적용돼요(동거하는 친족만 일하는 사업은 제외). 휴직을 시작하기 전날까지 근속 6개월 미만이면 거절할 수 있어요. 같은 자녀로 부모가 각각 3개월 이상 썼거나 한부모·장애아동 부모면 6개월을 더 쓸 수 있어요. 방학·휴교·자녀 질병 때 1주나 2주 육아휴직(1년에 1회)도 허용해야 해요. 휴직 중에는 해고할 수 없고, 끝나면 같은 업무나 같은 수준 임금의 일로 복귀시켜야 해요. 휴직 기간 급여는 고용보험 육아휴직 급여로 나와요(직원이 신청). 허용하지 않으면 500만원 이하 벌금, 휴직을 이유로 해고·불리한 처우를 하면 3년 이하 징역 또는 3천만원 이하 벌금(남녀고용평등법 제37조)."
    },
    {
      id: "penalty.main",
      label: "주요 의무 위반 시 벌칙·과태료",
      category: "penalty",
      unit: "문구",
      check: "D4",
      usedIn: [
        "16"
      ],
      values: [
        {
          value: {
            contract: "500만원 이하 벌금",
            wageStatement: "500만원 이하 과태료",
            fixedTermWritten: "500만원 이하 과태료",
            records: "500만원 이하 과태료",
            minimumWage: "3년 이하 징역 또는 2천만원 이하 벌금",
            basicProtection: "2년 이하 징역 또는 2천만원 이하 벌금"
          },
          effectiveFrom: "2026-10-08",
          effectiveTo: "2026-12-07",
          status: "verified",
          verifiedAt: "2026-11-11",
          verifiedBy: "Claude (국가법령정보센터 현행 원문 대조)",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제114조",
              quote: "500만원 이하의 벌금에 처한다",
              ref: "근로기준법#제114조",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제116조",
              quote: "500만원 이하의 과태료를 부과한다",
              paragraph: 2,
              ref: "근로기준법#제116조②",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "기간제법",
              article: "제24조",
              quote: "제17조의 규정을 위반하여 근로조건을 서면으로 명시하지 아니한 자",
              paragraph: 2,
              ref: "기간제법#제24조②",
              check: {
                ok: true,
                versionFrom: "2021-05-18",
                versionStatus: "current",
                lawEffective: "2021-05-18",
                lawNumber: "법률 제18177호"
              }
            },
            {
              type: "law",
              law: "최저임금법",
              article: "제28조",
              quote: "3년 이하의 징역 또는 2천만원 이하의 벌금에 처한다",
              paragraph: 1,
              ref: "최저임금법#제28조①",
              check: {
                ok: true,
                versionFrom: "2020-05-26",
                versionStatus: "current",
                lawEffective: "2020-05-26",
                lawNumber: "법률 제17326호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제110조",
              quote: "2년 이하의 징역 또는 2천만원 이하의 벌금에 처한다",
              ref: "근로기준법#제110조",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            }
          ]
        },
        {
          value: {
            contract: "500만원 이하 벌금",
            wageStatement: "500만원 이하 과태료",
            fixedTermWritten: "500만원 이하 과태료",
            records: "500만원 이하 과태료",
            minimumWage: "3년 이하 징역 또는 2천만원 이하 벌금",
            basicProtection: "2년 이하 징역 또는 2천만원 이하 벌금"
          },
          effectiveFrom: "2026-12-08",
          effectiveTo: "2026-12-31",
          status: "verified",
          verifiedAt: "2026-11-20",
          verifiedBy: "Claude (법제처 OPEN API 원문 대조)",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제114조",
              quote: "500만원 이하의 벌금에 처한다",
              ref: "근로기준법#제114조",
              check: {
                ok: true,
                versionFrom: "2026-12-08",
                versionStatus: "scheduled",
                lawEffective: "2026-12-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제116조",
              quote: "500만원 이하의 과태료를 부과한다",
              paragraph: 2,
              ref: "근로기준법#제116조②",
              check: {
                ok: true,
                versionFrom: "2026-12-08",
                versionStatus: "scheduled",
                lawEffective: "2026-12-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "기간제법",
              article: "제24조",
              quote: "제17조의 규정을 위반하여 근로조건을 서면으로 명시하지 아니한 자",
              paragraph: 2,
              ref: "기간제법#제24조②",
              check: {
                ok: true,
                versionFrom: "2021-05-18",
                versionStatus: "current",
                lawEffective: "2021-05-18",
                lawNumber: "법률 제18177호"
              }
            },
            {
              type: "law",
              law: "최저임금법",
              article: "제28조",
              quote: "3년 이하의 징역 또는 2천만원 이하의 벌금에 처한다",
              paragraph: 1,
              ref: "최저임금법#제28조①",
              check: {
                ok: true,
                versionFrom: "2026-12-08",
                versionStatus: "scheduled",
                lawEffective: "2026-12-08",
                lawNumber: "법률 제21534호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제110조",
              quote: "2년 이하의 징역 또는 2천만원 이하의 벌금에 처한다",
              ref: "근로기준법#제110조",
              check: {
                ok: true,
                versionFrom: "2026-12-08",
                versionStatus: "scheduled",
                lawEffective: "2026-12-08",
                lawNumber: "법률 제21533호"
              }
            }
          ],
          note: "2026-12-08 시행 근로기준법(법률 제21533호)·최저임금법(법률 제21534호): '근로감독관'이 '노동감독관'으로 바뀌고, 근로기준법 제114조 대상에서 제103조가, 제116조②에서 현장조사 거부(제4호)가 빠짐. 여기 적은 벌칙·과태료 금액은 모두 같음."
        },
        {
          value: {
            contract: "500만원 이하 벌금",
            wageStatement: "500만원 이하 과태료",
            fixedTermWritten: "500만원 이하 과태료",
            records: "500만원 이하 과태료",
            minimumWage: "3년 이하 징역 또는 2천만원 이하 벌금",
            basicProtection: "2년 이하 징역 또는 2천만원 이하 벌금"
          },
          effectiveFrom: "2027-01-01",
          effectiveTo: "2027-06-09",
          status: "verified",
          verifiedAt: "2026-11-20",
          verifiedBy: "Claude (법제처 OPEN API 원문 대조)",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제114조",
              quote: "500만원 이하의 벌금에 처한다",
              ref: "근로기준법#제114조",
              check: {
                ok: true,
                versionFrom: "2026-12-08",
                versionStatus: "scheduled",
                lawEffective: "2026-12-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제116조",
              quote: "500만원 이하의 과태료를 부과한다",
              paragraph: 2,
              ref: "근로기준법#제116조②",
              check: {
                ok: true,
                versionFrom: "2027-01-01",
                versionStatus: "scheduled",
                lawEffective: "2027-01-01",
                lawNumber: "법률 제21472호"
              }
            },
            {
              type: "law",
              law: "기간제법",
              article: "제24조",
              quote: "제17조의 규정을 위반하여 근로조건을 서면으로 명시하지 아니한 자",
              paragraph: 2,
              ref: "기간제법#제24조②",
              check: {
                ok: true,
                versionFrom: "2021-05-18",
                versionStatus: "current",
                lawEffective: "2021-05-18",
                lawNumber: "법률 제18177호"
              }
            },
            {
              type: "law",
              law: "최저임금법",
              article: "제28조",
              quote: "3년 이하의 징역 또는 2천만원 이하의 벌금에 처한다",
              paragraph: 1,
              ref: "최저임금법#제28조①",
              check: {
                ok: true,
                versionFrom: "2026-12-08",
                versionStatus: "scheduled",
                lawEffective: "2026-12-08",
                lawNumber: "법률 제21534호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제110조",
              quote: "2년 이하의 징역 또는 2천만원 이하의 벌금에 처한다",
              ref: "근로기준법#제110조",
              check: {
                ok: true,
                versionFrom: "2026-12-08",
                versionStatus: "scheduled",
                lawEffective: "2026-12-08",
                lawNumber: "법률 제21533호"
              }
            }
          ],
          note: "2027-01-01 시행 근로기준법 개정(법률 제21472호): 제116조② 과태료 대상에 제44조의4제1항·제4항·제5항 위반이 더해짐. 여기 적은 벌칙·과태료 금액은 모두 같음."
        },
        {
          value: {
            contract: "500만원 이하 벌금",
            wageStatement: "500만원 이하 과태료",
            fixedTermWritten: "500만원 이하 과태료",
            records: "500만원 이하 과태료",
            minimumWage: "3년 이하 징역 또는 2천만원 이하 벌금",
            basicProtection: "2년 이하 징역 또는 2천만원 이하 벌금"
          },
          effectiveFrom: "2027-06-10",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-20",
          verifiedBy: "Claude (법제처 OPEN API 원문 대조)",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제114조",
              quote: "500만원 이하의 벌금에 처한다",
              ref: "근로기준법#제114조",
              check: {
                ok: true,
                versionFrom: "2027-06-10",
                versionStatus: "scheduled",
                lawEffective: "2027-06-10",
                lawNumber: "법률 제21784호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제116조",
              quote: "500만원 이하의 과태료를 부과한다",
              paragraph: 2,
              ref: "근로기준법#제116조②",
              check: {
                ok: true,
                versionFrom: "2027-01-01",
                versionStatus: "scheduled",
                lawEffective: "2027-01-01",
                lawNumber: "법률 제21472호"
              }
            },
            {
              type: "law",
              law: "기간제법",
              article: "제24조",
              quote: "제17조의 규정을 위반하여 근로조건을 서면으로 명시하지 아니한 자",
              paragraph: 2,
              ref: "기간제법#제24조②",
              check: {
                ok: true,
                versionFrom: "2021-05-18",
                versionStatus: "current",
                lawEffective: "2021-05-18",
                lawNumber: "법률 제18177호"
              }
            },
            {
              type: "law",
              law: "최저임금법",
              article: "제28조",
              quote: "3년 이하의 징역 또는 2천만원 이하의 벌금에 처한다",
              paragraph: 1,
              ref: "최저임금법#제28조①",
              check: {
                ok: true,
                versionFrom: "2026-12-08",
                versionStatus: "scheduled",
                lawEffective: "2026-12-08",
                lawNumber: "법률 제21534호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제110조",
              quote: "2년 이하의 징역 또는 2천만원 이하의 벌금에 처한다",
              ref: "근로기준법#제110조",
              check: {
                ok: true,
                versionFrom: "2027-06-10",
                versionStatus: "scheduled",
                lawEffective: "2027-06-10",
                lawNumber: "법률 제21784호"
              }
            }
          ],
          note: "2027-06-10 시행 근로기준법 개정(법률 제21784호): 제60조에 항이 하나 더해져 제110조 대상이 제60조제4항부터 제6항까지로, 제114조 대상에 제60조제9항이 더해짐. 여기 적은 벌칙·과태료 금액은 모두 같음."
        }
      ],
      note: "법이 정한 최고 한도예요. 근로계약서(근로조건 명시·교부, 근로기준법 제17조) → 제114조 벌금. 임금명세서(제48조)·근로자 명부(제41조)·계약 서류 3년 보존(제42조) → 제116조② 과태료. 기간제·단시간 직원 근로조건 서면 명시(기간제법 제17조) → 기간제법 제24조② 과태료. 최저임금 미달 → 최저임금법 제28조①(징역과 벌금을 함께 받을 수 있음). 휴게(제54조)·휴일(제55조)·해고 예고(제26조)·출산전후휴가(제74조) 위반 → 근로기준법 제110조. 1~4명 사업장도 이 조문들이 적용돼요. 임금·퇴직금 체불은 '임금·퇴직금 체불 벌칙'(5년 이하 징역 또는 5천만원 이하 벌금)을 보세요."
    },
    {
      id: "penalty.wageArrears",
      label: "임금·퇴직금 체불 벌칙",
      category: "penalty",
      unit: "문구",
      check: "D5",
      usedIn: [
        "16"
      ],
      values: [
        {
          value: {
            wagePayment: "매월 1회 이상 정한 날짜에 전액",
            settleWithinDays: 14,
            wageArrears: "5년 이하 징역 또는 5천만원 이하 벌금",
            severanceArrears: "5년 이하 징역 또는 5천만원 이하 벌금",
            victimWish: "직원이 처벌을 원하지 않으면 기소하지 않음 (명단 공개된 체불사업주는 예외)"
          },
          effectiveFrom: "2026-10-08",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-11",
          verifiedBy: "Claude (국가법령정보센터 현행 원문 대조)",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제107조",
              quote: "5년 이하의 징역 또는 5천만원 이하의 벌금에 처한다",
              paragraph: 1,
              ref: "근로기준법#제107조①",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제43조",
              quote: "매월 1회 이상 일정한 날짜를 정하여 지급하여야 한다",
              paragraph: 2,
              ref: "근로기준법#제43조②",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제36조",
              quote: "14일 이내에 임금, 보상금, 그 밖의 모든 금품을 지급하여야 한다",
              ref: "근로기준법#제36조",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제107조",
              quote: "피해자의 명시적인 의사와 다르게 공소를 제기할 수 없다",
              paragraph: 2,
              ref: "근로기준법#제107조②",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "퇴직급여법",
              article: "제9조",
              quote: "14일 이내에 퇴직금을 지급하여야 한다",
              paragraph: 1,
              ref: "퇴직급여법#제9조①",
              check: {
                ok: true,
                versionFrom: "2026-07-01",
                versionStatus: "current",
                lawEffective: "2026-07-01",
                lawNumber: "법률 제21475호"
              }
            },
            {
              type: "law",
              law: "퇴직급여법",
              article: "제43조",
              quote: "5년 이하의 징역 또는 5천만원 이하의 벌금에 처한다",
              ref: "퇴직급여법#제43조",
              check: {
                ok: true,
                versionFrom: "2026-07-01",
                versionStatus: "current",
                lawEffective: "2026-07-01",
                lawNumber: "법률 제21475호"
              }
            }
          ]
        }
      ],
      note: "1~4명 사업장도 적용돼요(근로기준법 시행령 별표 1, 퇴직급여법은 모든 사업장). 임금은 통화로 직접 전액을 매월 1회 이상 정한 날짜에 줘야 하고(제43조), 퇴사하면 14일 안에 남은 임금·퇴직금 등을 모두 줘야 해요(제36조, 퇴직급여법 제9조 — 특별한 사정이 있으면 서로 합의해 미룰 수 있어요). 어기면 5년 이하 징역 또는 5천만원 이하 벌금(근로기준법 제107조①은 2026년 10월 8일부터 — 그 전에는 3년 이하 징역 또는 3천만원 이하 벌금이었어요, 퇴직급여법 제43조). 직원이 처벌을 원하지 않으면 기소하지 않지만, 체불사업주로 명단이 공개된 기간에는 예외예요."
    },
    {
      id: "hiring.gender",
      label: "채용 공고 성차별 금지",
      category: "hiring",
      unit: "문구",
      check: "D6",
      values: [
        {
          value: {
            rule: "모집·채용할 때 남녀를 차별하면 안 됨 (예: 여성만, 남성 우대)",
            conditions: "직무에 필요 없는 용모·키·체중 같은 신체 조건이나 미혼 조건을 내걸거나 요구하면 안 됨",
            exception: "직무의 성격상 특정 성이 불가피하게 요구되는 경우",
            penalty: "500만원 이하 벌금",
            scope: "동거하는 친족만 일하는 사업장·가사사용인 외 모든 사업장"
          },
          effectiveFrom: "2026-09-18",
          effectiveTo: "2026-11-26",
          status: "verified",
          verifiedAt: "2026-11-12",
          verifiedBy: "Claude (국가법령정보센터 현행 원문 대조)",
          sources: [
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제7조",
              quote: "근로자를 모집하거나 채용할 때 남녀를 차별하여서는 아니 된다",
              paragraph: 1,
              ref: "남녀고용평등법#제7조①",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제7조",
              quote: "그 직무의 수행에 필요하지 아니한 용모ㆍ키ㆍ체중 등의 신체적 조건, 미혼 조건",
              paragraph: 2,
              ref: "남녀고용평등법#제7조②",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제2조",
              quote: "직무의 성격에 비추어 특정 성이 불가피하게 요구되는 경우",
              ref: "남녀고용평등법#제2조",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제37조",
              quote: "500만원 이하의 벌금에 처한다",
              paragraph: 4,
              ref: "남녀고용평등법#제37조④",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법 시행령",
              article: "제2조",
              quote: "동거하는 친족만으로 이루어지는 사업 또는 사업장",
              paragraph: 1,
              ref: "남녀고용평등법 시행령#제2조①",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "대통령령 제36589호"
              }
            }
          ]
        },
        {
          value: {
            rule: "모집·채용할 때 남녀를 차별하면 안 됨 (예: 여성만, 남성 우대)",
            conditions: "직무에 필요 없는 용모·키·체중 같은 신체 조건이나 미혼 조건을 내걸거나 요구하면 안 됨",
            exception: "직무의 성격상 특정 성이 불가피하게 요구되는 경우",
            penalty: "500만원 이하 벌금",
            scope: "동거하는 친족만 일하는 사업장·가사사용인 외 모든 사업장"
          },
          effectiveFrom: "2026-11-27",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-20",
          verifiedBy: "Claude (법제처 OPEN API 원문 대조)",
          sources: [
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제7조",
              quote: "근로자를 모집하거나 채용할 때 남녀를 차별하여서는 아니 된다",
              paragraph: 1,
              ref: "남녀고용평등법#제7조①",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제7조",
              quote: "그 직무의 수행에 필요하지 아니한 용모ㆍ키ㆍ체중 등의 신체적 조건, 미혼 조건",
              paragraph: 2,
              ref: "남녀고용평등법#제7조②",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "법률 제21476호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제2조",
              quote: "직무의 성격에 비추어 특정 성이 불가피하게 요구되는 경우",
              ref: "남녀고용평등법#제2조",
              check: {
                ok: true,
                versionFrom: "2026-11-27",
                versionStatus: "scheduled",
                lawEffective: "2026-11-27",
                lawNumber: "법률 제21700호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법",
              article: "제37조",
              quote: "500만원 이하의 벌금에 처한다",
              paragraph: 4,
              ref: "남녀고용평등법#제37조④",
              check: {
                ok: true,
                versionFrom: "2026-11-27",
                versionStatus: "scheduled",
                lawEffective: "2026-11-27",
                lawNumber: "법률 제21700호"
              }
            },
            {
              type: "law",
              law: "남녀고용평등법 시행령",
              article: "제2조",
              quote: "동거하는 친족만으로 이루어지는 사업 또는 사업장",
              paragraph: 1,
              ref: "남녀고용평등법 시행령#제2조①",
              check: {
                ok: true,
                versionFrom: "2026-09-18",
                versionStatus: "current",
                lawEffective: "2026-09-18",
                lawNumber: "대통령령 제36589호"
              }
            }
          ],
          note: "2026-11-27 시행 남녀고용평등법 개정(법률 제21700호): 직장 내 성희롱 정의에 '법인의 대표자'가 더해지고(제2조), 난임치료휴가를 이유로 한 불리한 처우를 처벌하는 조항이 생김(제37조②). 채용 차별 금지·예외와 위반 벌칙(500만원 이하 벌금)은 같음."
        }
      ],
      note: '1~4명 사업장도 적용돼요. "여성만", "남성 우대", "키 160cm 이상", "미혼"처럼 성별이나 직무와 상관없는 외모·결혼 조건을 공고에 쓰지 않아요. 2026년 9월 18일 시행 판 원문으로 확인했어요.'
    },
    {
      id: "hiring.age",
      label: "채용 공고 연령차별 금지",
      category: "hiring",
      unit: "문구",
      check: "D7",
      values: [
        {
          value: {
            rule: "모집·채용에서 합리적인 이유 없이 나이로 차별하면 안 됨 (예: 20대만, 35세 이하)",
            indirect: "나이 외의 기준이라도 특정 나이대에 특히 불리하면 연령차별로 봄",
            exception: "직무의 성격상 특정 나이 기준이 불가피하게 요구되는 경우 등",
            penalty: "500만원 이하 벌금",
            scope: "직원을 쓰는 모든 사업주"
          },
          effectiveFrom: "2022-06-10",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-12",
          verifiedBy: "Claude (국가법령정보센터 현행 원문 대조)",
          sources: [
            {
              type: "law",
              law: "고령자고용법",
              article: "제4조의4",
              quote: "합리적인 이유 없이 연령을 이유로 근로자 또는 근로자가 되려는 사람을 차별하여서는 아니 된다",
              paragraph: 1,
              ref: "고령자고용법#제4조의4①",
              check: {
                ok: true,
                versionFrom: "2022-06-10",
                versionStatus: "current",
                lawEffective: "2022-06-10",
                lawNumber: "법률 제18921호"
              }
            },
            {
              type: "law",
              law: "고령자고용법",
              article: "제4조의4",
              quote: "특정 연령집단에 특히 불리한 결과를 초래하는 경우에는 연령차별로 본다",
              paragraph: 2,
              ref: "고령자고용법#제4조의4②",
              check: {
                ok: true,
                versionFrom: "2022-06-10",
                versionStatus: "current",
                lawEffective: "2022-06-10",
                lawNumber: "법률 제18921호"
              }
            },
            {
              type: "law",
              law: "고령자고용법",
              article: "제4조의5",
              quote: "직무의 성격에 비추어 특정 연령기준이 불가피하게 요구되는 경우",
              ref: "고령자고용법#제4조의5",
              check: {
                ok: true,
                versionFrom: "2022-06-10",
                versionStatus: "current",
                lawEffective: "2022-06-10",
                lawNumber: "법률 제18921호"
              }
            },
            {
              type: "law",
              law: "고령자고용법",
              article: "제23조의3",
              quote: "500만원 이하의 벌금에 처한다",
              paragraph: 2,
              ref: "고령자고용법#제23조의3②",
              check: {
                ok: true,
                versionFrom: "2022-06-10",
                versionStatus: "current",
                lawEffective: "2022-06-10",
                lawNumber: "법률 제18921호"
              }
            },
            {
              type: "law",
              law: "고령자고용법",
              article: "제2조",
              quote: "“사업주”란 근로자를 사용하여 사업을 하는 자를 말한다",
              ref: "고령자고용법#제2조",
              check: {
                ok: true,
                versionFrom: "2022-06-10",
                versionStatus: "current",
                lawEffective: "2022-06-10",
                lawNumber: "법률 제18921호"
              }
            }
          ]
        }
      ],
      note: '1~4명 사업장도 적용돼요. "20대", "35세 이하", "젊은 분"처럼 나이를 조건으로 거는 표현은 쓰지 않아요. 다른 법이 정한 나이 기준(예: 18세 미만 야간 근로 제한)을 지키려는 하한은 합리적인 이유가 될 수 있어요.'
    },
    {
      id: "minor.nightHoliday",
      label: "18세 미만 야간·휴일 근로 제한",
      category: "work",
      unit: "문구",
      check: "D8",
      values: [
        {
          value: {
            night: "오후 10시 ~ 오전 6시",
            rule: "18세 미만은 야간·휴일에 일하게 할 수 없음",
            exception: "본인 동의가 있고 고용노동부장관 인가를 받은 경우",
            docs: "나이를 증명하는 가족관계기록사항 증명서와 친권자(후견인) 동의서를 갖춰 둠",
            scope: "1~4명 사업장도 적용"
          },
          effectiveFrom: "2026-10-08",
          effectiveTo: null,
          status: "verified",
          verifiedAt: "2026-11-12",
          verifiedBy: "Claude (국가법령정보센터 현행 원문 대조)",
          sources: [
            {
              type: "law",
              law: "근로기준법",
              article: "제70조",
              quote: "18세 미만자를 오후 10시부터 오전 6시까지의 시간 및 휴일에 근로시키지 못한다",
              paragraph: 2,
              ref: "근로기준법#제70조②",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            },
            {
              type: "law",
              law: "근로기준법",
              article: "제66조",
              quote: "가족관계기록사항에 관한 증명서와 친권자 또는 후견인의 동의서를 사업장에 갖추어 두어야 한다",
              ref: "근로기준법#제66조",
              check: {
                ok: true,
                versionFrom: "2026-10-08",
                versionStatus: "current",
                lawEffective: "2026-10-08",
                lawNumber: "법률 제21533호"
              }
            }
          ]
        }
      ],
      note: "1~4명 사업장도 적용돼요(근로기준법 시행령 별표 1: 제66조, 제70조②③). 18세 미만은 하루 7시간·주 35시간 한도도 따로 있어요(minor.limits). 2026년 10월 8일 시행 판 원문으로 확인했어요."
    }
  ]
};
var RULES_FILE = rules_default;
var BY_ID = new Map(RULES_FILE.rules.map((r) => [r.id, r]));
function allRules() {
  return RULES_FILE.rules;
}
function resolveRule(id, date) {
  const rule = BY_ID.get(id);
  if (!rule) return { ok: false, id, label: id, reason: "unknownRule", sources: [] };
  const hit = rule.values.find(
    (v) => (!v.effectiveFrom || date >= v.effectiveFrom) && (!v.effectiveTo || date <= v.effectiveTo)
  );
  if (!hit) return { ok: false, id, label: rule.label, reason: "noValueForDate", sources: [], note: rule.note };
  if (hit.status === "pending" || hit.value === null || hit.value === void 0) {
    return {
      ok: false,
      id,
      label: rule.label,
      reason: "pending",
      status: hit.status,
      effectiveFrom: hit.effectiveFrom,
      sources: hit.sources ?? [],
      note: hit.note ?? rule.note
    };
  }
  return {
    ok: true,
    id,
    label: rule.label,
    value: hit.value,
    status: hit.status,
    effectiveFrom: hit.effectiveFrom,
    effectiveTo: hit.effectiveTo,
    verifiedAt: hit.verifiedAt,
    sources: hit.sources ?? [],
    note: hit.note ?? rule.note
  };
}
function ruleValue(id, date) {
  const r = resolveRule(id, date);
  if (!r.ok) throw new Error(`규칙 ${id}의 ${date} 기준 값이 없습니다 (${r.reason})`);
  return r.value;
}
var STATUS_LABEL = {
  verified: "원문 확인",
  partial: "일부 확인",
  announced: "발표 기준 · 법령 개정 전",
  pending: "시행령 발표 전",
  needsExpert: "전문가 확인 권장",
  missing: "이 날짜의 기준이 아직 발표되지 않았어요"
};
var DAY_MS = 864e5;
function isISODate(s) {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const [y, m, d] = s.split("-").map(Number);
  return m >= 1 && m <= 12 && d >= 1 && d <= daysInMonth(y, m);
}
function parts(iso2) {
  const [y, m, d] = iso2.split("-").map(Number);
  return { y, m, d };
}
function fromParts(y, m, d) {
  return `${String(y).padStart(4, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}
function toDays(iso2) {
  const { y, m, d } = parts(iso2);
  return Math.floor(Date.UTC(y, m - 1, d) / DAY_MS);
}
function fromDays(n) {
  const dt = new Date(n * DAY_MS);
  return fromParts(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
}
function daysInMonth(y, m) {
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}
function addDays(iso2, n) {
  return fromDays(toDays(iso2) + n);
}
function diffDays(a, b) {
  return toDays(b) - toDays(a);
}
function addMonths(iso2, n) {
  const { y, m, d } = parts(iso2);
  const total = y * 12 + (m - 1) + n;
  const ny = Math.floor(total / 12);
  const nm = total % 12 + 1;
  return fromParts(ny, nm, Math.min(d, daysInMonth(ny, nm)));
}
function addYears(iso2, n) {
  return addMonths(iso2, n * 12);
}
function monthOf(iso2) {
  return iso2.slice(0, 7);
}
function startOfMonth(ym2) {
  return `${ym2}-01`;
}
function endOfMonth(ym2) {
  const [y, m] = ym2.split("-").map(Number);
  return fromParts(y, m, daysInMonth(y, m));
}
function addMonthsYM(ym2, n) {
  return monthOf(addMonths(`${ym2}-01`, n));
}
function nextMonth15(iso2) {
  const { y, m } = parts(iso2);
  const nm = m === 12 ? 1 : m + 1;
  const ny = m === 12 ? y + 1 : y;
  return fromParts(ny, nm, 15);
}
function weekday(iso2) {
  return ((toDays(iso2) + 3) % 7 + 7) % 7;
}
function startOfWeek(iso2) {
  return addDays(iso2, -weekday(iso2));
}
function listDates(from, to) {
  const out = [];
  for (let n = toDays(from); n <= toDays(to); n++) out.push(fromDays(n));
  return out;
}
function minDate(a, b) {
  return a <= b ? a : b;
}
function maxDate(a, b) {
  return a >= b ? a : b;
}
function fmtMD(iso2) {
  if (!iso2) return "—";
  const { m, d } = parts(iso2);
  return `${String(m).padStart(2, "0")}.${String(d).padStart(2, "0")}`;
}
function dDayLabel(days) {
  if (days === 0) return "D-day";
  return days > 0 ? `D-${days}` : `D+${-days}`;
}
function isHHMM(s) {
  return typeof s === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
}
function toMin(t) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}
function spanMinutes(start, end) {
  const s = toMin(start);
  let e = toMin(end);
  if (e <= s) e += 1440;
  return { s, e };
}
function nightOverlapMinutes(start, end) {
  const { s, e } = spanMinutes(start, end);
  const windows = [
    [-120, 360],
    // 전날 22:00 ~ 당일 06:00
    [1320, 1800],
    // 당일 22:00 ~ 다음날 06:00
    [2760, 3240]
  ];
  let total = 0;
  for (const [ws, we] of windows) total += Math.max(0, Math.min(e, we) - Math.max(s, ws));
  return total;
}
function localDate(isoDateTime) {
  if (!isoDateTime) return "";
  const d = new Date(isoDateTime);
  if (Number.isNaN(d.getTime())) return isoDateTime.slice(0, 10);
  return fromParts(d.getFullYear(), d.getMonth() + 1, d.getDate());
}
var HOLIDAY_SOURCE = {
  label: "정부 발표 대조 목록 + 이후 연도 자동 갱신",
  status: "checked",
  note: "2026·2027년은 정부 발표와 대조했고, 이후 연도는 자동으로 받아 와요."
};
var HOLIDAYS = [
  { date: "2026-01-01", name: "신정" },
  { date: "2026-02-16", name: "설날 연휴" },
  { date: "2026-02-17", name: "설날" },
  { date: "2026-02-18", name: "설날 연휴" },
  { date: "2026-03-02", name: "삼일절 대체공휴일", substitute: true },
  { date: "2026-05-01", name: "노동절" },
  { date: "2026-05-05", name: "어린이날" },
  { date: "2026-05-25", name: "부처님오신날 대체공휴일", substitute: true },
  { date: "2026-06-03", name: "전국동시지방선거" },
  { date: "2026-07-17", name: "제헌절" },
  { date: "2026-08-17", name: "광복절 대체공휴일", substitute: true },
  { date: "2026-09-24", name: "추석 연휴" },
  { date: "2026-09-25", name: "추석" },
  { date: "2026-10-05", name: "개천절 대체공휴일", substitute: true },
  { date: "2026-10-09", name: "한글날" },
  { date: "2026-12-25", name: "성탄절" },
  { date: "2027-01-01", name: "신정" },
  { date: "2027-02-08", name: "설날 연휴" },
  { date: "2027-02-09", name: "설날 대체공휴일", substitute: true },
  { date: "2027-03-01", name: "삼일절" },
  { date: "2027-05-03", name: "노동절 대체공휴일", substitute: true },
  { date: "2027-05-05", name: "어린이날" },
  { date: "2027-05-13", name: "부처님오신날" },
  { date: "2027-07-19", name: "제헌절 대체공휴일", substitute: true },
  { date: "2027-08-16", name: "광복절 대체공휴일", substitute: true },
  { date: "2027-09-14", name: "추석 연휴" },
  { date: "2027-09-15", name: "추석" },
  { date: "2027-09-16", name: "추석 연휴" },
  { date: "2027-10-04", name: "개천절 대체공휴일", substitute: true },
  { date: "2027-10-11", name: "한글날 대체공휴일", substitute: true },
  { date: "2027-12-27", name: "성탄절 대체공휴일", substitute: true }
];
var WEEKEND_HOLIDAYS = [
  { date: "2026-03-01", name: "삼일절" },
  { date: "2026-05-24", name: "부처님오신날" },
  { date: "2026-06-06", name: "현충일" },
  { date: "2026-08-15", name: "광복절" },
  { date: "2026-09-26", name: "추석 연휴" },
  { date: "2026-10-03", name: "개천절" },
  { date: "2027-02-06", name: "설날 연휴" },
  { date: "2027-02-07", name: "설날" },
  { date: "2027-05-01", name: "노동절" },
  { date: "2027-06-06", name: "현충일" },
  { date: "2027-07-17", name: "제헌절" },
  { date: "2027-08-15", name: "광복절" },
  { date: "2027-10-03", name: "개천절" },
  { date: "2027-10-09", name: "한글날" },
  { date: "2027-12-25", name: "성탄절" }
];
var MAP = new Map([...HOLIDAYS, ...WEEKEND_HOLIDAYS].map((h) => [h.date, h]));
function holidayOn(date) {
  return MAP.get(date);
}
function registerHolidays(list2) {
  let added = 0;
  for (const h of list2) {
    if (MAP.has(h.date) || !/^\d{4}-\d{2}-\d{2}$/.test(h.date)) continue;
    MAP.set(h.date, { date: h.date, name: h.name, substitute: /대체/.test(h.name) });
    added++;
  }
  return added;
}
var isUnder5 = (scale) => scale === "1-4";
function conditionAt(conditions, employeeId, date) {
  let hit = null;
  for (const c of conditions) {
    if (c.employeeId !== employeeId || c.effectiveFrom > date) continue;
    if (!hit || c.effectiveFrom > hit.effectiveFrom || c.effectiveFrom === hit.effectiveFrom && c.createdAt > hit.createdAt) hit = c;
  }
  return hit;
}
function conditionHistory(conditions, employeeId) {
  const list2 = conditions.filter((c) => c.employeeId === employeeId).sort((a, b) => a.effectiveFrom < b.effectiveFrom ? -1 : a.effectiveFrom > b.effectiveFrom ? 1 : a.createdAt < b.createdAt ? -1 : 1);
  const dedup = [];
  for (const c of list2) {
    if (dedup.length && dedup[dedup.length - 1].effectiveFrom === c.effectiveFrom) dedup[dedup.length - 1] = c;
    else dedup.push(c);
  }
  return dedup.map((c, i) => ({ ...c, effectiveTo: i < dedup.length - 1 ? addDays(dedup[i + 1].effectiveFrom, -1) : null }));
}
function netMinutes(s) {
  const { s: a, e } = spanMinutes(s.start, s.end);
  return Math.max(0, e - a - (s.breakMin || 0));
}
function weeklyHours(c) {
  if (!c) return 0;
  if (c.variable) return c.variableWeeklyHours ?? 0;
  return c.schedule.reduce((sum, d) => sum + (d ? netMinutes(d) : 0), 0) / 60;
}
function workDaysPerWeek(c) {
  if (!c || c.variable) return 0;
  return c.schedule.filter(Boolean).length;
}
function dailyScheduledHours(c) {
  if (!c) return 0;
  const days = workDaysPerWeek(c);
  if (!days) return weeklyHours(c) / 5;
  return weeklyHours(c) / days;
}
function isEmployed(e, date) {
  return date >= e.hireDate && (!e.resignDate || date <= e.resignDate);
}
function dayPlan(state, e, date) {
  const ovs = state.overrides.filter((o) => o.employeeId === e.id && o.date === date);
  const cond2 = conditionAt(state.conditions, e.id, date);
  const wd = weekday(date);
  const ph = holidayOn(date);
  const scale = state.workplace?.scale ?? "1-4";
  const base = {
    date,
    employeeId: e.id,
    contract: null,
    shift: null,
    off: null,
    overrides: ovs,
    isWeeklyHoliday: cond2 ? cond2.weeklyHolidayDay === wd : wd === 6,
    publicHoliday: ph ? ph.name : null,
    variableNeedsInput: false
  };
  if (!isEmployed(e, date) || !cond2) return base;
  const contract = cond2.variable ? null : cond2.schedule[wd] ?? null;
  base.contract = contract;
  const change = ovs.find((o) => o.kind === "change");
  const extra = ovs.find((o) => o.kind === "extra");
  const subIn = ovs.find((o) => o.kind === "subIn");
  const offOv = ovs.find((o) => o.kind === "absent" || o.kind === "leave" || o.kind === "subOut");
  if (offOv) {
    base.off = offOv.kind;
    return base;
  }
  const pick2 = change ?? subIn ?? extra;
  if (pick2 && pick2.start && pick2.end) {
    base.shift = {
      employeeId: e.id,
      date,
      start: pick2.start,
      end: pick2.end,
      breakMin: pick2.breakMin,
      kind: pick2.kind === "subIn" ? "subIn" : pick2.kind === "extra" ? "extra" : "change",
      overrideId: pick2.id
    };
    return base;
  }
  if (cond2.variable) {
    base.variableNeedsInput = true;
    return base;
  }
  if (contract) {
    if (ph && !isUnder5(scale)) {
      base.off = "publicHoliday";
      return base;
    }
    base.shift = { employeeId: e.id, date, ...contract, kind: "regular", overrideId: null };
  }
  return base;
}
function currentTimes(rec, edits) {
  const mine = edits.filter((x) => x.recordId === rec.id).sort((a, b) => a.at < b.at ? -1 : 1);
  return mine.length ? mine[mine.length - 1].after : rec.original;
}
function workedSegment(state, e, date) {
  const plan = dayPlan(state, e, date);
  const rec = state.attendance.find((r) => r.employeeId === e.id && r.date === date);
  if (rec) {
    const t = currentTimes(rec, state.attendanceEdits);
    if (rec.status === "confirmed" && t.clockIn && t.clockOut) {
      let start = t.clockIn;
      let end = t.clockOut;
      const breakMin = plan.shift?.breakMin ?? 0;
      if (plan.shift && rec.approval !== "actual") {
        const tol = state.workplace?.lateToleranceMin ?? 5;
        const ps = toMin(plan.shift.start);
        const pe = spanMinutes(plan.shift.start, plan.shift.end).e;
        const ci = toMin(start);
        const co = spanMinutes(plan.shift.start, end).e;
        if (ci < ps || ci - ps <= tol) start = plan.shift.start;
        if (co > pe || pe - co <= tol) end = plan.shift.end;
      }
      return { seg: { date, start, end, breakMin, source: "attendance", recordNo: rec.recordNo }, pending: false, plan };
    }
    if (plan.shift) {
      return {
        seg: { date, start: plan.shift.start, end: plan.shift.end, breakMin: plan.shift.breakMin, source: "pendingAsSchedule", recordNo: rec.recordNo },
        pending: true,
        plan
      };
    }
    return { seg: null, pending: true, plan };
  }
  if (plan.shift) {
    return { seg: { date, start: plan.shift.start, end: plan.shift.end, breakMin: plan.shift.breakMin, source: "schedule", recordNo: null }, pending: false, plan };
  }
  return { seg: null, pending: false, plan };
}
function classifyClock(plan, clockIn, clockOut, toleranceMin, gps, how = "gps") {
  if (gps === "outside" || gps === "denied")
    return { status: "exception", reason: how === "qr" ? "QR 확인 없이 기록" : gps === "outside" ? "반경 밖 기록" : "위치 확인 거부 — 수동 기록" };
  if (!clockIn) return { status: "exception", reason: "출근 기록 없음" };
  if (!clockOut) return { status: "pending", reason: "퇴근 기록 전" };
  if (!plan.shift) return { status: "pending", reason: "예정에 없는 근무" };
  const ps = toMin(plan.shift.start);
  const pe = spanMinutes(plan.shift.start, plan.shift.end).e;
  const ci = toMin(clockIn);
  const co = spanMinutes(plan.shift.start, clockOut).e;
  if (ci < ps - toleranceMin) return { status: "pending", reason: "예정보다 일찍 출근" };
  if (co > pe + toleranceMin) return { status: "pending", reason: "예정보다 늦게 퇴근" };
  const notes = [];
  if (ci > ps + toleranceMin) notes.push("지각(일하지 않은 시간만 빼고 계산)");
  if (co < pe - toleranceMin) notes.push("조퇴(일하지 않은 시간만 빼고 계산)");
  return { status: "confirmed", reason: notes.join(", ") };
}
function contractDriftWeeks(state, e, baseDate) {
  let diffWeeks = 0;
  for (let w = 1; w <= 4; w++) {
    const ws = addDays(startOfWeek(baseDate), -7 * w);
    const cond2 = conditionAt(state.conditions, e.id, addDays(ws, 6));
    if (!cond2 || cond2.variable) continue;
    let actual = 0;
    for (const d of listDates(ws, addDays(ws, 6))) {
      const p = dayPlan(state, e, d);
      if (p.shift) actual += netMinutes(p.shift);
    }
    if (Math.abs(actual / 60 - weeklyHours(cond2)) >= 1) diffWeeks++;
  }
  return diffWeeks;
}
var won = (n) => Math.round(n);
function weeklyHolidayHours(weeklyHrs, date) {
  const min = ruleValue("weeklyHoliday.minWeeklyHours", date);
  if (weeklyHrs < min) return 0;
  return Math.min(weeklyHrs, 40) / 40 * 8;
}
function monthlyHours(weeklyHrs, date) {
  return Math.round((weeklyHrs + weeklyHolidayHours(weeklyHrs, date)) * 365 / 7 / 12);
}
function monthlyWageEstimate(c, date) {
  if (!c) return 0;
  return won(monthlyHours(weeklyHours(c), date) * c.hourlyWage) + (c.mealAllowance || 0);
}
var VERDICT_LABEL = {
  expected: "가입 대상 예상",
  excluded: "제외 예상",
  check: "확인 필요",
  noRule: "기준 발표 전"
};
var INSURANCE_LABEL = {
  pension: "국민연금",
  health: "건강보험",
  ltc: "장기요양",
  employment: "고용보험",
  industrial: "산재보험"
};
function judgeInputFor(e, c) {
  return {
    ageBand: e.ageBand,
    startedBefore65: e.startedBefore65,
    employmentType: e.employmentType,
    hireDate: e.hireDate,
    contractEnd: e.contractEnd,
    isForeign: e.isForeign,
    visa: e.foreign?.visa ?? null,
    nationality: e.foreign?.nationality ?? "",
    weeklyHours: weeklyHours(c),
    variable: !!c?.variable
  };
}
function contractMonths(j) {
  if (j.employmentType === "regular" || !j.contractEnd) return Infinity;
  return (diffDays(j.hireDate, j.contractEnd) + 1) / 30.4;
}
function judgeInsurance(j, date) {
  const monthlyH = j.weeklyHours * 365 / 7 / 12;
  const months = contractMonths(j);
  const daily = j.employmentType === "daily";
  const variableNote = j.variable ? ["매주 달라요 — 주 평균 예상 시간으로 판정"] : [];
  const out = [];
  out.push({ kind: "industrial", verdict: "expected", reasons: ["하루만 일해도 적용, 보험료는 전액 사장님 부담"], basis: ["insurance.industrial.rate"] });
  {
    const rule = resolveRule("insurance.employment.eligibility", date);
    const reasons = [...variableNote];
    let verdict;
    if (j.isForeign) {
      verdict = "check";
      reasons.push("외국인 고용보험 적용은 체류자격마다 달라요 (전문가 확인 권장)");
    } else if (!rule.ok) {
      if (daily || months >= 3) {
        verdict = "expected";
        reasons.push(daily ? "일용근로자는 적용" : "3개월 이상 계속 근로는 적용");
      } else {
        verdict = "noRule";
        reasons.push('2027.1.1부터 "보수가 소득기준 미만이면 제외"로 바뀌어요 — 이 날짜의 소득기준이 아직 발표되지 않았어요');
      }
    } else if (daily) {
      verdict = "expected";
      reasons.push("일용근로자는 적용 (근로내용 확인신고로 갈음)");
    } else if (monthlyH < 60 || j.weeklyHours < 15) {
      if (months >= 3) {
        verdict = "expected";
        reasons.push("주 15시간 미만이지만 3개월 이상 계속 근로는 적용");
      } else {
        verdict = "excluded";
        reasons.push(`월 60시간 미만 또는 주 15시간 미만 (주 ${j.weeklyHours.toFixed(1)}시간)`);
      }
    } else {
      verdict = "expected";
      reasons.push(`주 ${j.weeklyHours.toFixed(1)}시간`);
    }
    if (verdict === "expected" && j.ageBand === "65+") {
      if (j.startedBefore65 === null) {
        verdict = "check";
        reasons.push("65세 전부터 일했는지 확인 필요");
      } else if (!j.startedBefore65) reasons.push("65세 이후 새로 고용 — 실업급여 보험료 없음(고용안정 사장님분만)");
    }
    out.push({ kind: "employment", verdict, reasons, basis: ["insurance.employment.eligibility", "insurance.employment.age65"] });
  }
  {
    const reasons = [...variableNote];
    let verdict;
    if (j.isForeign) {
      verdict = "check";
      reasons.push("외국인 건강보험은 확인 필요");
    } else if (daily) {
      verdict = "check";
      reasons.push("하루 단위 고용 — 1개월 미만 일용은 제외, 계속 여부 확인 필요");
    } else if (months < 1) {
      verdict = "excluded";
      reasons.push("1개월 미만 계약");
    } else if (monthlyH < 60 || j.weeklyHours < 15) {
      verdict = "excluded";
      reasons.push(monthlyH < 60 ? `월 60시간 미만 단시간 (월 약 ${monthlyH.toFixed(0)}시간)` : `주 15시간 미만 — 월 60시간 경계 근처(월 약 ${monthlyH.toFixed(0)}시간)라 실제 계약 기준 확인 권장`);
    } else {
      verdict = "expected";
      reasons.push(`월 약 ${monthlyH.toFixed(0)}시간`);
    }
    out.push({ kind: "health", verdict, reasons, basis: ["insurance.health.rate"] });
    out.push({ kind: "ltc", verdict, reasons: ["건강보험과 함께 부과"], basis: ["insurance.ltc.rate"] });
  }
  {
    const reasons = [...variableNote];
    let verdict;
    if (j.ageBand === "under18") {
      verdict = "check";
      reasons.push("18세 미만 — 확인 필요");
    } else if (j.ageBand === "60-64" || j.ageBand === "65+") {
      verdict = "excluded";
      reasons.push("사업장가입자 나이 18세 이상 60세 미만");
    } else if (j.isForeign) {
      verdict = "check";
      reasons.push(j.nationality ? `국적(${j.nationality})별 상호주의 확인 필요` : "국적별 상호주의 — 국적 입력 시 안내, 확인 필요");
    } else if (daily) {
      verdict = "check";
      reasons.push("일용 — 1개월 이상 계속 + 월 8일 이상 또는 월 60시간 이상이면 포함");
    } else if (months < 1) {
      verdict = "excluded";
      reasons.push("1개월 미만 계약");
    } else if (monthlyH < 60 || j.weeklyHours < 15) {
      verdict = "excluded";
      reasons.push(monthlyH < 60 ? "월 60시간 미만 단시간 (예외 있음)" : "주 15시간 미만 — 월 60시간 경계 근처, 실제 계약 기준 확인 권장 (예외 있음)");
    } else {
      verdict = "expected";
      reasons.push("18세 이상 60세 미만, 월 60시간 이상");
    }
    out.push({ kind: "pension", verdict, reasons, basis: ["insurance.pension.age", "insurance.pension.rate"] });
  }
  const order = ["pension", "health", "ltc", "employment", "industrial"];
  return order.map((k) => out.find((o) => o.kind === k));
}
var floor10 = (n) => Math.floor(n / 10) * 10;
function st(r) {
  if (!r.ok) return "missing";
  return r.status === "announced" ? "announced" : r.status === "partial" ? "partial" : "verified";
}
function premiums(base, date, judgments, industry, ageBand, startedBefore65) {
  const rows = [];
  const v = (k) => judgments.find((j) => j.kind === k)?.verdict ?? "check";
  const excludedRow = (kind, verdict, basis) => ({ kind, verdict, worker: 0, employer: 0, status: "excluded", note: verdict === "excluded" ? "제외 예상" : "", basis });
  {
    const rate = resolveRule("insurance.pension.rate", date);
    const bi = resolveRule("insurance.pension.baseIncome", date);
    const verdict = v("pension");
    if (verdict === "excluded") rows.push(excludedRow("pension", verdict, ["insurance.pension.rate"]));
    else if (!rate.ok || !bi.ok) rows.push({ kind: "pension", verdict, worker: null, employer: null, status: "missing", note: !rate.ok ? "이 날짜의 요율이 아직 발표되지 않았어요" : "이 날짜의 기준소득월액 상·하한이 아직 발표되지 않았어요", basis: ["insurance.pension.rate", "insurance.pension.baseIncome"] });
    else {
      const b = Math.min(bi.value.max, Math.max(bi.value.min, Math.floor(base / bi.value.truncateUnder) * bi.value.truncateUnder));
      const amt = floor10(b * rate.value);
      rows.push({ kind: "pension", verdict, worker: amt, employer: amt, status: st(rate), note: `기준소득월액 ${b.toLocaleString("ko-KR")}원 × ${(rate.value * 100).toFixed(2)}%`, basis: ["insurance.pension.rate", "insurance.pension.baseIncome"] });
    }
  }
  {
    const verdict = v("health");
    const hr = resolveRule("insurance.health.rate", date);
    const lr = resolveRule("insurance.ltc.rate", date);
    if (verdict === "excluded") {
      rows.push(excludedRow("health", verdict, ["insurance.health.rate"]));
      rows.push(excludedRow("ltc", verdict, ["insurance.ltc.rate"]));
    } else {
      if (!hr.ok) rows.push({ kind: "health", verdict, worker: null, employer: null, status: "missing", note: "이 날짜의 요율이 아직 발표되지 않았어요", basis: ["insurance.health.rate"] });
      else {
        const amt = floor10(base * hr.value / 2);
        rows.push({ kind: "health", verdict, worker: amt, employer: amt, status: st(hr), note: `${base.toLocaleString("ko-KR")}원 × ${(hr.value / 2 * 100).toFixed(3)}%`, basis: ["insurance.health.rate"] });
      }
      if (!lr.ok) rows.push({ kind: "ltc", verdict, worker: null, employer: null, status: "missing", note: "이 날짜의 요율이 아직 발표되지 않았어요", basis: ["insurance.ltc.rate"] });
      else {
        const amt = floor10(base * lr.value / 2);
        rows.push({ kind: "ltc", verdict, worker: amt, employer: amt, status: st(lr), note: `소득 × ${(lr.value / 2 * 100).toFixed(4)}%`, basis: ["insurance.ltc.rate"] });
      }
    }
  }
  {
    const verdict = v("employment");
    const ur = resolveRule("insurance.employment.unemploymentRate", date);
    const sr = resolveRule("insurance.employment.stabilityRate", date);
    if (verdict === "excluded") rows.push(excludedRow("employment", verdict, ["insurance.employment.eligibility"]));
    else if (verdict === "noRule") rows.push({ kind: "employment", verdict, worker: null, employer: null, status: "missing", note: "이 날짜의 가입 기준이 아직 발표되지 않았어요", basis: ["insurance.employment.eligibility"] });
    else if (!ur.ok || !sr.ok) rows.push({ kind: "employment", verdict, worker: null, employer: null, status: "missing", note: "이 날짜의 요율이 아직 발표되지 않았어요", basis: ["insurance.employment.unemploymentRate"] });
    else {
      const noUnemployment = ageBand === "65+" && startedBefore65 === false;
      const w = noUnemployment ? 0 : floor10(base * ur.value / 2);
      const er = floor10(base * ((noUnemployment ? 0 : ur.value / 2) + sr.value.under150));
      rows.push({ kind: "employment", verdict, worker: w, employer: er, status: st(ur), note: noUnemployment ? "65세 이후 신규 고용 — 실업급여분 없음" : `근로자 ${(ur.value / 2 * 100).toFixed(2)}% / 사장님 ${((ur.value / 2 + sr.value.under150) * 100).toFixed(2)}% (150명 미만)`, basis: ["insurance.employment.unemploymentRate", "insurance.employment.stabilityRate"] });
    }
  }
  {
    const r = resolveRule("insurance.industrial.rate", date);
    if (industry === "service") rows.push({ kind: "industrial", verdict: "expected", worker: 0, employer: null, status: "missing", note: "기타 서비스업 산재요율은 근로복지공단 고지서로 확인해 주세요", basis: ["insurance.industrial.rate"] });
    else if (!r.ok) rows.push({ kind: "industrial", verdict: "expected", worker: 0, employer: null, status: "missing", note: "이 날짜의 산재요율이 아직 발표되지 않았어요", basis: ["insurance.industrial.rate"] });
    else rows.push({ kind: "industrial", verdict: "expected", worker: 0, employer: floor10(base * r.value.total), status: st(r), note: `${(r.value.total * 100).toFixed(2)}% 전액 사장님`, basis: ["insurance.industrial.rate"] });
  }
  return rows;
}
function premiumTotals(rows) {
  const incomplete = rows.some((r) => r.verdict !== "excluded" && (r.worker === null || r.employer === null || r.verdict === "check"));
  if (rows.some((r) => r.worker === null || r.employer === null)) return { worker: null, employer: null, incomplete: true };
  return { worker: rows.reduce((s, r) => s + (r.worker ?? 0), 0), employer: rows.reduce((s, r) => s + (r.employer ?? 0), 0), incomplete };
}
function insuranceBase(c, date) {
  if (!c) return 0;
  const limit = resolveRule("tax.mealAllowanceNonTaxable", date);
  const meal = c.mealAllowance || 0;
  return monthlyWageEstimate(c, date) - Math.min(meal, limit.ok ? limit.value : 0);
}
function employeeInsurance(state, e, date) {
  const c = conditionAt(state.conditions, e.id, date);
  const judgments = judgeInsurance(judgeInputFor(e, c), date);
  const base = insuranceBase(c, date);
  const rows = premiums(base, date, judgments, state.workplace?.industry ?? "food", e.ageBand, e.startedBefore65);
  return { condition: c, judgments, base, rows, totals: premiumTotals(rows), monthlyHours: c ? monthlyHours(weeklyHours(c), date) : 0 };
}
function noticeFor(state, employeeId, month) {
  return state.insuranceNotices.filter((n) => n.employeeId === employeeId && n.fromMonth <= month).sort((a, b) => a.fromMonth < b.fromMonth ? 1 : a.fromMonth > b.fromMonth ? -1 : a.enteredAt < b.enteredAt ? 1 : -1)[0];
}
function employeeMonthlyPremiums(state, e, month, date) {
  const ins = employeeInsurance(state, e, date);
  const notice = noticeFor(state, e.id, month);
  const kinds = ["pension", "health", "ltc", "employment"];
  return kinds.map((k) => {
    const label = INSURANCE_LABEL[k];
    const n = notice?.amounts[k];
    if (n != null) return { code: k, label, amount: n, source: "notice", note: `고지서 금액 (${notice.fromMonth}부터 입력값)` };
    const row = ins.rows.find((r) => r.kind === k);
    if (row.verdict === "excluded") return { code: k, label, amount: 0, source: "excluded", note: "제외 예상" };
    if (row.verdict === "check" || row.verdict === "noRule") return { code: k, label, amount: null, source: "missing", note: `${VERDICT_LABEL[row.verdict]} — 고지서 금액을 입력하면 공제해요` };
    if (row.worker === null) return { code: k, label, amount: null, source: "missing", note: row.note };
    return { code: k, label, amount: row.worker, source: "estimate", note: `예상 금액${row.status === "announced" ? " · 발표 기준" : ""}` };
  });
}
function reportDeadlines(eventDate, date) {
  const r = resolveRule("insurance.reportDeadline", date);
  const days = r.ok ? r.value.health.days : 14;
  const health = addDays(eventDate, days);
  const others = nextMonth15(eventDate);
  return { health, others, first: health < others ? health : others, ruleOk: r.ok };
}
function lossDate(resignDate) {
  return addDays(resignDate, 1);
}
function checkMinimumWage(hourlyWage, date) {
  const r = resolveRule("minimumWage.hourly", date);
  if (!r.ok) return { status: "noRule", required: null, wage: hourlyWage };
  return { status: hourlyWage >= r.value ? "ok" : "below", required: r.value, wage: hourlyWage, ruleStatus: r.status };
}
function dailyWorkerIncomeTax(dailyPay, date) {
  const r = ruleValue("tax.dailyWorker", date);
  const round2 = (n) => Math.round(n * 100) / 100;
  const calc = Math.floor(round2(Math.max(0, dailyPay - r.deductionPerDay) * r.rate));
  return calc - Math.floor(round2(calc * r.taxCredit));
}
function localIncomeTax(incomeTax) {
  return Math.floor(Math.max(0, incomeTax) / 100) * 10;
}
var LOCAL_TAX_NOTE = "소득세의 10%예요 (지방세법 제103조의13)";
var RESIGN_WEEK_FLAG = "퇴사하는 주 — 자동 포함하지 않음, 확인 필요";
function dayCalc(state, e, d, scale) {
  const cond2 = conditionAt(state.conditions, e.id, d);
  if (!cond2) return null;
  const { seg, pending, plan } = workedSegment(state, e, d);
  const wage = cond2.hourlyWage;
  const contractMin = plan.contract ? netMinutes(plan.contract) : 0;
  let netMin = 0;
  let nightMin = 0;
  if (seg) {
    netMin = netMinutes(seg);
    nightMin = Math.min(netMin, nightOverlapMinutes(seg.start, seg.end));
  }
  let paidOffMin = 0;
  let paidOffKind = null;
  if (!isUnder5(scale) && (plan.off === "leave" || plan.off === "publicHoliday") && contractMin > 0) {
    paidOffMin = contractMin;
    paidOffKind = plan.off;
  }
  const holiday = plan.isWeeklyHoliday || !isUnder5(scale) && !!plan.publicHoliday;
  return { date: d, wage, netMin, nightMin, holiday, pending, paidOffMin, paidOffKind, contractMin, basePay: netMin / 60 * wage };
}
function premiumsFor(days, weekDays, contractWeekly, inPeriod, date) {
  const otRate = ruleValue("premium.overtime", date);
  const nightRate = ruleValue("premium.night", date).rate;
  const hol = ruleValue("premium.holiday", date);
  const ptRate = ruleValue("fixedTerm.partTimeOvertime", date).premium;
  const out = { overtimeMin: 0, overtimePay: 0, nightMin: 0, nightPay: 0, holidayWithin8Min: 0, holidayOver8Min: 0, holidayPay: 0, partTimeOverMin: 0, partTimeOverPay: 0 };
  for (const d of days) {
    if (!inPeriod(d.date)) continue;
    out.nightMin += d.nightMin;
    out.nightPay += d.nightMin / 60 * d.wage * nightRate;
    if (d.holiday && d.netMin > 0) {
      const w8 = Math.min(d.netMin, 480);
      const o8 = Math.max(0, d.netMin - 480);
      out.holidayWithin8Min += w8;
      out.holidayOver8Min += o8;
      out.holidayPay += w8 / 60 * d.wage * hol.within8h + o8 / 60 * d.wage * hol.over8h;
    }
  }
  for (const [weekEnd, wdays] of weekDays) {
    const work = wdays.filter((d) => !d.holiday);
    let dailyOT = 0;
    let regular = 0;
    let ptOver = 0;
    for (const d of work) {
      const ot = Math.max(0, d.netMin - 480);
      if (inPeriod(d.date)) dailyOT += ot;
      regular += Math.min(d.netMin, 480);
      ptOver += Math.max(0, Math.min(d.netMin, 480) - d.contractMin);
    }
    const weeklyOT = inPeriod(weekEnd) ? Math.max(0, regular - 2400) : 0;
    const wageAtEnd = wdays[wdays.length - 1]?.wage ?? 0;
    const dayWage = (dd) => wdays.find((x) => x.date === dd)?.wage ?? wageAtEnd;
    for (const d of work) {
      if (!inPeriod(d.date)) continue;
      const ot = Math.max(0, d.netMin - 480);
      out.overtimePay += ot / 60 * dayWage(d.date) * otRate;
    }
    out.overtimeMin += dailyOT + weeklyOT;
    out.overtimePay += weeklyOT / 60 * wageAtEnd * otRate;
    const cw = contractWeekly(weekEnd);
    if (cw > 0 && cw < 40 && inPeriod(weekEnd)) {
      const pt = Math.max(0, ptOver - weeklyOT);
      out.partTimeOverMin += pt;
      out.partTimeOverPay += pt / 60 * wageAtEnd * ptRate;
    }
  }
  return out;
}
function computePayrollLine(input) {
  const { state, employee: e, scale } = input;
  const from = maxDate(input.from, e.hireDate);
  const to = e.resignDate ? minDate(input.to, e.resignDate) : input.to;
  const refDate = input.to;
  const under5 = isUnder5(scale);
  const warnings = [];
  const items = [];
  const inPeriod = (d) => d >= from && d <= to;
  const calcStart = startOfWeek(from);
  const calcEnd = addDays(startOfWeek(to), 6);
  const allDays = [];
  if (from <= to) {
    for (const d of listDates(calcStart, calcEnd)) {
      const c = dayCalc(state, e, d, scale);
      if (c) allDays.push(c);
    }
  }
  const days = allDays.filter((d) => inPeriod(d.date));
  const weekMap = /* @__PURE__ */ new Map();
  for (const d of allDays) {
    const we = addDays(startOfWeek(d.date), 6);
    if (!weekMap.has(we)) weekMap.set(we, []);
    weekMap.get(we).push(d);
  }
  const workedMin = days.reduce((s, d) => s + d.netMin, 0);
  const basePay = days.reduce((s, d) => s + d.basePay, 0);
  const wages = Array.from(new Set(days.filter((d) => d.netMin > 0 || d.paidOffMin > 0).map((d) => d.wage)));
  const wageText = wages.length <= 1 ? `${(wages[0] ?? conditionAt(state.conditions, e.id, to)?.hourlyWage ?? 0).toLocaleString("ko-KR")}원` : wages.map((w) => `${w.toLocaleString("ko-KR")}원`).join(" → ");
  items.push({
    code: "base",
    label: "기본급",
    amount: won(basePay),
    formula: `확정 근무 ${(workedMin / 60).toFixed(1).replace(/\.0$/, "")}시간 × ${wageText}`,
    basis: ["minimumWage.hourly"]
  });
  const belowDays = days.filter((d) => d.netMin > 0 && checkMinimumWage(d.wage, d.date).status === "below");
  if (belowDays.length) {
    const req = checkMinimumWage(belowDays[0].wage, belowDays[0].date).required;
    warnings.push({ level: "risk", text: `최저임금 미달 ${belowDays.length}일 — 시급 ${belowDays[0].wage.toLocaleString("ko-KR")}원 < ${req?.toLocaleString("ko-KR")}원 (${fmtMD(belowDays[0].date)}부터)`, basis: ["minimumWage.hourly"] });
  }
  const noRuleDays = days.filter((d) => d.netMin > 0 && checkMinimumWage(d.wage, d.date).status === "noRule");
  if (noRuleDays.length) warnings.push({ level: "check", text: `${fmtMD(noRuleDays[0].date)} 등 ${noRuleDays.length}일은 최저임금 기준이 아직 발표되지 않았어요`, basis: ["minimumWage.hourly"] });
  const whRows = [];
  let whPay = 0;
  const cond2 = (d) => conditionAt(state.conditions, e.id, d);
  for (const [weekEnd, wdays] of weekMap) {
    if (!inPeriod(weekEnd) && !(e.resignDate && weekEnd > to && inPeriod(e.resignDate))) continue;
    const weekStart = addDays(weekEnd, -6);
    const c = cond2(minDate(weekEnd, to));
    if (!c) continue;
    const flags = [];
    const employedDays = wdays.filter((d) => d.date >= e.hireDate && (!e.resignDate || d.date <= e.resignDate));
    let sched;
    if (c.variable) {
      sched = employedDays.reduce((s, d) => s + d.netMin, 0) / 60;
      flags.push("매주 달라요 — 실제 근무로 계산, 확인 필요");
    } else {
      sched = employedDays.reduce((s, d) => s + d.contractMin, 0) / 60;
    }
    if (weekStart < e.hireDate) flags.push("입사한 주 — 근무한 날 기준 비례, 확인 필요");
    const hist = [c.variable ? sched : weeklyHours(c)];
    for (let k = 1; k <= 3; k++) {
      const ws = addDays(weekStart, -7 * k);
      if (addDays(ws, 6) < e.hireDate) break;
      const ck = cond2(addDays(ws, 6));
      hist.push(ck ? ck.variable ? ck.variableWeeklyHours ?? 0 : weeklyHours(ck) : 0);
    }
    const avg4w = hist.reduce((a, b) => a + b, 0) / hist.length;
    const plans = employedDays.map((d) => dayPlan(state, e, d.date));
    const absent = plans.some((p) => p.off === "absent");
    const subs = plans.some((p) => p.overrides.some((o) => o.kind === "subIn" || o.kind === "subOut"));
    if (subs) flags.push("대타로 바뀐 날 포함 — 근무일 변경으로 처리, 확인 필요");
    const minH = ruleValue("weeklyHoliday.minWeeklyHours", weekEnd);
    const eligible = avg4w >= minH && !absent && sched > 0;
    const hours = eligible ? Math.min(sched, 40) / 40 * 8 : 0;
    const wageW = c.hourlyWage;
    let included = eligible;
    if (e.resignDate && e.resignDate >= weekStart && e.resignDate < weekEnd) {
      flags.push(RESIGN_WEEK_FLAG);
      included = false;
    }
    if (absent) flags.push("결근 있음 — 개근 요건 미충족");
    if (avg4w < minH) flags.push(`4주 평균 ${avg4w.toFixed(1)}시간 < ${minH}시간`);
    const amount = won(hours * wageW);
    if (included) whPay += amount;
    whRows.push({ weekStart, weekEnd, scheduledHours: Math.round(sched * 100) / 100, avg4w: Math.round(avg4w * 100) / 100, perfectAttendance: !absent, eligible, included, hours: Math.round(hours * 100) / 100, amount, flags });
  }
  whRows.sort((a, b) => a.weekEnd < b.weekEnd ? -1 : 1);
  items.push({
    code: "weeklyHoliday",
    label: "주휴수당",
    amount: won(whPay),
    formula: whRows.filter((r) => r.included).length ? whRows.filter((r) => r.included).map((r) => `주 ${r.scheduledHours}시간→${r.hours}시간`).join(" + ") : "대상 주 없음",
    basis: ["weeklyHoliday.minWeeklyHours", "weeklyHoliday.paidHours"]
  });
  if (whRows.some((r) => r.flags.includes(RESIGN_WEEK_FLAG))) warnings.push({ level: "check", text: "퇴사하는 주의 주휴수당은 자동으로 넣지 않았어요. 지급 여부는 전문가와 확인해 주세요", basis: ["weeklyHoliday.paidHours"] });
  const contractWeekly = (we) => {
    const c = cond2(we);
    return c && !c.variable ? weeklyHours(c) : 0;
  };
  const prem = premiumsFor(allDays, weekMap, contractWeekly, inPeriod, refDate);
  const premTotal = prem.overtimePay + prem.nightPay + prem.holidayPay + prem.partTimeOverPay;
  if (under5) {
    items.push({
      code: "premium",
      label: "연장·야간·휴일 가산",
      amount: 0,
      formula: "1~4명 사업장은 가산 미적용",
      basis: ["scope.under5.appliedArticles"],
      note: `상시 4명 이하 사업장은 연장·야간·휴일 가산분이 적용되지 않아요. 일한 시간의 임금은 그대로 드려야 해요.${premTotal > 0 ? ` (5명 이상이었다면 약 ${won(premTotal).toLocaleString("ko-KR")}원)` : ""}`
    });
  } else {
    if (prem.overtimeMin) items.push({ code: "overtime", label: "연장 가산", amount: won(prem.overtimePay), formula: `${(prem.overtimeMin / 60).toFixed(1)}시간 × 시급 × 50%`, basis: ["premium.overtime"] });
    if (prem.nightMin) items.push({ code: "night", label: "야간 가산", amount: won(prem.nightPay), formula: `${(prem.nightMin / 60).toFixed(1)}시간(22~06시) × 시급 × 50%`, basis: ["premium.night"] });
    if (prem.holidayWithin8Min || prem.holidayOver8Min) items.push({ code: "holiday", label: "휴일 가산", amount: won(prem.holidayPay), formula: `8시간 이내 ${(prem.holidayWithin8Min / 60).toFixed(1)}시간 × 50% + 초과 ${(prem.holidayOver8Min / 60).toFixed(1)}시간 × 100%`, basis: ["premium.holiday"] });
    if (prem.partTimeOverMin) items.push({ code: "partTimeOver", label: "단시간 초과근로 가산", amount: won(prem.partTimeOverPay), formula: `소정근로시간 초과 ${(prem.partTimeOverMin / 60).toFixed(1)}시간 × 시급 × 50% (근사)`, basis: ["fixedTerm.partTimeOvertime"] });
    if (!prem.overtimeMin && !prem.nightMin && !prem.holidayWithin8Min && !prem.holidayOver8Min && !prem.partTimeOverMin)
      items.push({ code: "premium", label: "연장·야간·휴일 가산", amount: 0, formula: "해당 근무 없음", basis: ["premium.overtime", "premium.night", "premium.holiday"] });
  }
  const phMin = days.filter((d) => d.paidOffKind === "publicHoliday").reduce((s, d) => s + d.paidOffMin, 0);
  const lvMin = days.filter((d) => d.paidOffKind === "leave").reduce((s, d) => s + d.paidOffMin, 0);
  const phPay = days.filter((d) => d.paidOffKind === "publicHoliday").reduce((s, d) => s + d.paidOffMin / 60 * d.wage, 0);
  const lvPay = days.filter((d) => d.paidOffKind === "leave").reduce((s, d) => s + d.paidOffMin / 60 * d.wage, 0);
  if (phMin) items.push({ code: "publicHoliday", label: "공휴일 유급", amount: won(phPay), formula: `${(phMin / 60).toFixed(1)}시간 × 시급`, basis: ["holidays.legal"] });
  if (lvMin) items.push({ code: "leavePay", label: "연차 사용일 유급", amount: won(lvPay), formula: `${(lvMin / 60).toFixed(1)}시간 × 시급`, basis: ["annualLeave.accrual"] });
  if (under5 && days.some((d) => dayPlan(state, e, d.date).off === "leave")) warnings.push({ level: "info", text: "1~4명 사업장은 연차 규정 미적용 — 연차로 표시한 날은 무급으로 계산했어요", basis: ["scope.under5.appliedArticles"] });
  const lastCond = cond2(to);
  let taxFree = 0;
  if (lastCond?.mealAllowance) {
    const periodDays = diffDays(input.from, input.to) + 1;
    const employedDays = Math.max(0, diffDays(from, to) + 1);
    const meal = won(lastCond.mealAllowance * employedDays / periodDays);
    const limit = ruleValue("tax.mealAllowanceNonTaxable", refDate);
    taxFree = Math.min(meal, limit);
    items.push({ code: "meal", label: "식대", amount: meal, formula: employedDays < periodDays ? `월 ${lastCond.mealAllowance.toLocaleString("ko-KR")}원 × ${employedDays}/${periodDays}일` : `월 고정`, basis: ["tax.mealAllowanceNonTaxable"], note: `월 ${limit.toLocaleString("ko-KR")}원까지 비과세` });
  }
  for (const adj of input.manual?.adjustments ?? []) {
    items.push({ code: "adjust", label: adj.label || "조정", amount: won(adj.amount), formula: "사장님 직접 입력", basis: [] });
  }
  const gross = items.reduce((s, i) => s + i.amount, 0);
  if (e.probationEnd && e.probationEnd >= from) warnings.push({ level: "check", text: "수습 중 — 감액하지 않고 계산했어요. 감액 가능 여부는 전문가와 확인해 주세요", basis: ["minimumWage.probation"] });
  const pendingDays = days.filter((d) => d.pending).map((d) => d.date);
  if (pendingDays.length) warnings.push({ level: "check", text: `확인 대기 근무 ${pendingDays.length}일 — 확인하기 전까지는 예정 시간으로 계산해요`, basis: [] });
  if (lastCond?.variable) warnings.push({ level: "check", text: "매주 달라요 — 입력한 실제 근무로 계산했어요", basis: [] });
  if (e.ageBand === "under18") warnings.push({ level: "info", text: "18세 미만 — 근무 화면의 시간 한도·야간·휴일 경고를 확인하세요", basis: ["minor.limits"] });
  const deductions = [];
  if (!input.grossOnly) {
    const month = monthOf(to);
    const prem3 = employeeMonthlyPremiums(state, e, month, to);
    for (const p of prem3) deductions.push(p);
    if (e.employmentType === "daily") {
      const perDay = /* @__PURE__ */ new Map();
      for (const d of days) perDay.set(d.date, (perDay.get(d.date) ?? 0) + d.basePay);
      let tax = 0;
      for (const [dd, pay] of perDay) tax += dailyWorkerIncomeTax(won(pay), dd);
      deductions.push({ code: "incomeTax", label: "소득세 (일용)", amount: tax, source: "dailyFormula", note: "(1일 지급액 − 15만 원) × 6% − 산출세액의 55%" });
    } else {
      const mt = input.manual?.incomeTax;
      deductions.push(
        mt != null ? { code: "incomeTax", label: "소득세", amount: mt, source: "manual", note: "사장님 직접 입력" } : { code: "incomeTax", label: "소득세", amount: null, source: "missing", note: "직접 입력해 주세요 (세무 전문가 확인 권장)" }
      );
    }
    const lt = input.manual?.localTax;
    const it = deductions.find((d) => d.code === "incomeTax")?.amount ?? null;
    deductions.push(
      lt != null ? { code: "localTax", label: "지방소득세", amount: lt, source: "manual", note: "사장님 직접 입력" } : it != null ? { code: "localTax", label: "지방소득세", amount: localIncomeTax(it), source: "estimate", note: LOCAL_TAX_NOTE } : { code: "localTax", label: "지방소득세", amount: null, source: "missing", note: "소득세를 입력하면 자동으로 계산해요" }
    );
  }
  const deductionTotal = deductions.reduce((s, d) => s + (d.amount ?? 0), 0);
  const netComplete = deductions.every((d) => d.amount !== null);
  const ruleIds = Array.from(new Set(items.flatMap((i) => i.basis).concat(["minimumWage.hourly"])));
  const ruleRefs = ruleIds.map((id) => {
    const r = resolveRule(id, refDate);
    return { id, status: r.ok ? r.status : r.reason, verifiedAt: r.ok ? r.verifiedAt : void 0 };
  });
  return {
    employeeId: e.id,
    alias: e.alias,
    period: { from: input.from, to: input.to },
    payDate: input.payDate,
    hours: {
      worked: workedMin / 60,
      night: prem.nightMin / 60,
      overtime: prem.overtimeMin / 60,
      holidayWithin8: prem.holidayWithin8Min / 60,
      holidayOver8: prem.holidayOver8Min / 60,
      partTimeOver: prem.partTimeOverMin / 60,
      paidLeave: lvMin / 60,
      paidPublicHoliday: phMin / 60
    },
    workDays: days.filter((d) => d.netMin > 0).length,
    wageText,
    items,
    gross,
    taxFree,
    deductions,
    deductionTotal,
    net: gross - deductionTotal,
    netComplete,
    warnings,
    pendingDays,
    weeklyHolidayDetail: whRows,
    ruleRefs
  };
}
function quickWage(q) {
  const wh = q.schedule.reduce((s, d) => s + (d ? netMinutes(d) : 0), 0) / 60;
  const whh = weeklyHolidayHours(wh, q.date);
  const night = q.schedule.reduce((s, d) => s + (d ? Math.min(netMinutes(d), nightOverlapMinutes(d.start, d.end)) : 0), 0) / 60;
  const daily = q.schedule.reduce((s, d) => s + (d ? Math.max(0, netMinutes(d) - 480) : 0), 0) / 60;
  const regular = q.schedule.reduce((s, d) => s + (d ? Math.min(netMinutes(d), 480) : 0), 0) / 60;
  const weeklyOT = Math.max(0, regular - 40);
  const otRate = ruleValue("premium.overtime", q.date);
  const nightRate = ruleValue("premium.night", q.date).rate;
  const premIf5 = (daily + weeklyOT) * q.hourlyWage * otRate + night * q.hourlyWage * nightRate;
  const breakRule = resolveRule("break.minimum", q.date);
  const breakIssues = [];
  if (breakRule.ok) {
    q.schedule.forEach((d, i) => {
      if (!d) return;
      const gross = netMinutes({ ...d, breakMin: 0 });
      const need = gross >= 480 ? breakRule.value.per8h : gross >= 240 ? breakRule.value.per4h : 0;
      if (d.breakMin < need) breakIssues.push(`${["월", "화", "수", "목", "금", "토", "일"][i]}요일 휴게 ${d.breakMin}분 < 최소 ${need}분`);
    });
  }
  const mh = monthlyHours(wh, q.date);
  const prem = isUnder5(q.scale) ? 0 : premIf5;
  return {
    weeklyHours: wh,
    minWage: checkMinimumWage(q.hourlyWage, q.date),
    weeklyHolidayHours: whh,
    weeklyHolidayPay: won(whh * q.hourlyWage),
    monthlyHours: mh,
    monthlyPay: won(mh * q.hourlyWage + prem * 365 / 7 / 12),
    weeklyPremiumIf5: won(premIf5),
    weeklyPremium: won(prem),
    nightHoursWeekly: night,
    breakIssues
  };
}
function payrollPeriodFor(wp, month) {
  const payMonth = wp.payMonthBasis === "previous" ? addMonthsYM(month, 1) : month;
  const last = Number(endOfMonth(payMonth).slice(8));
  const payDate = `${payMonth}-${String(Math.min(wp.payDay, last)).padStart(2, "0")}`;
  return { from: startOfMonth(month), to: endOfMonth(month), payDate };
}
function payrollFor(state, month) {
  return state.payrolls.find((p) => p.month === month);
}
function payrollLines(state, month) {
  const p = payrollFor(state, month);
  if (p?.status === "confirmed" && p.confirmedLines) return { lines: p.confirmedLines, confirmed: true, payroll: p };
  return { lines: draftLines(state, month), confirmed: false, payroll: p };
}
function draftLines(state, month) {
  const wp = state.workplace;
  if (!wp) return [];
  const { from, to, payDate } = payrollPeriodFor(wp, month);
  const p = payrollFor(state, month);
  const scale = p?.scaleConfirmed ?? wp.scale;
  return state.employees.filter((e) => e.hireDate <= to && (!e.resignDate || e.resignDate >= from)).map((e) => computePayrollLine({ state, employee: e, from, to, payDate, scale, manual: p?.manual.find((m) => m.employeeId === e.id) ?? null }));
}
function pendingAttendanceIn(state, month) {
  const wp = state.workplace;
  if (!wp) return [];
  const { from, to } = payrollPeriodFor(wp, month);
  return state.attendance.filter((a) => a.date >= from && a.date <= to && a.status !== "confirmed");
}
function severanceAmount(i, minServiceDays = 365) {
  const extra = ((i.bonusAnnual ?? 0) + (i.leaveAllowanceAnnual ?? 0)) * (3 / 12);
  const avg = i.days3m > 0 ? (i.wage3m + extra) / i.days3m : 0;
  const used = avg < i.ordinaryDaily ? "ordinary" : "average";
  const usedDaily = used === "ordinary" ? i.ordinaryDaily : avg;
  if (i.serviceDays < minServiceDays) {
    return { eligible: false, reason: `계속근로 1년 미만 (재직 ${i.serviceDays}일)`, averageDaily: Math.floor(avg), ordinaryDaily: i.ordinaryDaily, used, usedDaily, amount: 0, extraAdded: won(extra) };
  }
  return {
    eligible: true,
    reason: "",
    averageDaily: Math.floor(avg),
    ordinaryDaily: i.ordinaryDaily,
    used,
    usedDaily,
    amount: won(Math.floor(usedDaily) * 30 * i.serviceDays / 365),
    extraAdded: won(extra)
  };
}
function estimateSeverance(state, e, asOf) {
  const last = e.resignDate ?? asOf;
  const serviceDays = diffDays(e.hireDate, last) + 1;
  const c = conditionAt(state.conditions, e.id, last);
  const wh = weeklyHours(c);
  const notes = [];
  const rule = resolveRule("severance.basic", last);
  const minWeekly = rule.ok ? rule.value.minWeeklyHours : 15;
  const payDays = rule.ok ? rule.value.paymentDays : 14;
  const periodTo = last;
  const periodFrom = addMonths(addDays(last, 1), -3);
  const days3m = diffDays(periodFrom, periodTo) + 1;
  const line = computePayrollLine({ state, employee: e, from: periodFrom, to: periodTo, payDate: periodTo, scale: state.workplace?.scale ?? "1-4", grossOnly: true });
  const wage3m = line.gross;
  const ordinaryDaily = won((c?.hourlyWage ?? 0) * dailyScheduledHours(c));
  const calc = severanceAmount({ serviceDays, wage3m, days3m, ordinaryDaily, bonusAnnual: e.bonusAnnual, leaveAllowanceAnnual: e.leaveAllowanceAnnual });
  let applicable = calc.eligible ? "yes" : "no";
  if (e.isForeign && e.foreign?.visa === "E-9") {
    applicable = "e9";
    notes.push("E-9: 출국만기보험에 가입하면 퇴직금 제도를 설정한 것으로 보고, 지급은 출국 후 14일 이내예요 (외국인고용법 제13조)");
  }
  if (wh < minWeekly) {
    applicable = "no";
    notes.push(`4주 평균 주 ${minWeekly}시간 미만은 퇴직금 대상이 아니에요`);
  }
  if (c?.variable) {
    applicable = applicable === "no" ? "no" : "check";
    notes.push("매주 달라요 — 주 15시간 판정 확인 필요");
  }
  if (e.employmentType === "daily") {
    applicable = applicable === "no" ? "no" : "check";
    notes.push("하루 단위·짧은 계약의 반복 — 계속근로 확인 필요");
  }
  if (e.probationEnd && e.probationEnd >= periodFrom) notes.push("평균임금 기간에 수습이 있어요 — 제외 기간 여부는 전문가 확인 필요");
  if (e.bonusAnnual || e.leaveAllowanceAnnual) notes.push("상여·연차수당 3/12 가산은 법령에 없는 실무 기준이에요 (전문가 확인 권장)");
  if (calc.used === "ordinary") notes.push("평균임금이 통상임금보다 낮아 통상임금으로 계산했어요 (근로기준법 제2조②)");
  notes.push("1~4명 사업장도 퇴직금은 적용돼요. 퇴직소득세는 계산하지 않아요");
  const monthlyAccrual = won(line.gross / 3 / 12);
  return {
    ...calc,
    applicable,
    notes,
    serviceDays,
    oneYearDate: addYears(e.hireDate, 1),
    paymentDue: e.resignDate ? addDays(e.resignDate, payDays) : null,
    periodFrom,
    periodTo,
    wage3m,
    days3m,
    monthlyAccrual,
    weeklyHours: wh
  };
}
function annualDaysForYear(completedYears, rule) {
  if (completedYears < 1) return 0;
  return Math.min(rule.max, rule.base + Math.floor((completedYears - 1) / 2) * rule.plusEvery2Years);
}
function firstYearMonthly(hireDate, asOf, absentMonths) {
  let months = 0;
  for (let k = 1; k <= 11; k++) {
    if (addMonths(hireDate, k) <= asOf) months++;
  }
  return Math.max(0, months - absentMonths);
}
function leaveAccrual(state, e, asOf) {
  const empty = (reason) => ({ applicable: false, reason, firstYearDays: 0, annualDays: 0, totalDays: 0, usedDays: 0, remainingDays: 0, partTime: false, totalHours: null, usedHours: null, remainingHours: null, currentYearStart: e.hireDate, currentYearEnd: e.hireDate, promotion: null });
  if (isUnder5(state.workplace?.scale)) return empty("1~4명 사업장은 연차 규정이 적용되지 않아요 (근로기준법 시행령 별표 1)");
  const c = conditionAt(state.conditions, e.id, asOf);
  const wh = weeklyHours(c);
  const minW = resolveRule("weeklyHoliday.minWeeklyHours", asOf);
  if (wh < (minW.ok ? minW.value : 15)) return empty("주 15시간 미만은 연차가 없어요");
  const rule = resolveRule("annualLeave.accrual", asOf);
  if (!rule.ok) return empty("연차 규칙이 이 날짜에 없어요");
  const years = Math.floor(diffDays(e.hireDate, asOf) / 365.25);
  let yearStart = e.hireDate;
  for (let y = 1; y <= years; y++) yearStart = addYears(e.hireDate, y);
  const yearEnd = addYears(yearStart, 1);
  const absences = state.overrides.filter((o) => o.employeeId === e.id && o.kind === "absent");
  let absentMonths = 0;
  for (let k = 0; k < 11; k++) {
    const ms = addMonths(e.hireDate, k);
    const me2 = addMonths(e.hireDate, k + 1);
    if (absences.some((a) => a.date >= ms && a.date < me2)) absentMonths++;
  }
  const firstYearDays = firstYearMonthly(e.hireDate, asOf, absentMonths);
  const annualDays = annualDaysForYear(years, rule.value);
  const totalDays = years >= 1 ? annualDays : firstYearDays;
  const used = state.leaveRequests.filter((l) => l.employeeId === e.id && l.status === "approved" && l.date >= yearStart && l.date < yearEnd);
  const usedOverrides = state.overrides.filter((o) => o.employeeId === e.id && o.kind === "leave" && o.date >= yearStart && o.date < yearEnd && !used.some((u) => u.date === o.date));
  const dailyHours = c && !c.variable ? wh / Math.max(1, c.schedule.filter(Boolean).length) : 8;
  const usedHoursTotal = used.reduce((s, l) => s + (l.hours ?? dailyHours), 0) + usedOverrides.length * dailyHours;
  const partTime = wh < 40;
  let totalHours = null;
  if (partTime) {
    totalHours = Math.ceil(totalDays * (wh / 40) * 8);
  }
  const usedDays = Math.round(usedHoursTotal / dailyHours * 10) / 10;
  let promotion = null;
  const promo = resolveRule("annualLeave.promotion", asOf);
  if (years >= 1 && promo.ok) {
    const p = promo.value.overOneYear;
    const notifyFrom = addMonths(yearEnd, -p.notifyMonthsBefore);
    promotion = { notifyFrom, notifyTo: addDays(notifyFrom, p.notifyWindowDays - 1), designateBy: addMonths(yearEnd, -p.designateMonthsBefore) };
  }
  return {
    applicable: true,
    reason: "",
    firstYearDays,
    annualDays,
    totalDays,
    usedDays,
    remainingDays: Math.max(0, Math.round((totalDays - usedDays) * 10) / 10),
    partTime,
    totalHours,
    usedHours: partTime ? Math.round(usedHoursTotal * 10) / 10 : null,
    remainingHours: partTime && totalHours != null ? Math.max(0, Math.round((totalHours - usedHoursTotal) * 10) / 10) : null,
    currentYearStart: yearStart,
    currentYearEnd: addDays(yearEnd, -1),
    promotion
  };
}
var TYPE_LABEL = {
  probationEnd: "수습 종료",
  contractEnd: "계약 만료",
  visaExpiry: "체류기간 만료",
  healthCert: "보건증 유효기간",
  payday: "급여 지급일",
  insAcquisition: "4대보험 입사 신고",
  insLoss: "4대보험 퇴사 신고",
  severanceYear: "퇴직금 준비",
  severancePay: "퇴직금 지급 기한",
  minWageTransition: "최저임금 전환",
  dailyRoster: "근로자 명부 추가",
  retentionEnd: "서류 보관 종료",
  leavePromotion: "연차 사용 촉진",
  fixedTerm2y: "기간제 2년"
};
function alertDates(date, recurring) {
  const offs = recurring ? [3, 0] : [30, 7, 3, 0];
  return offs.map((o) => addDays(date, -o));
}
function computeDeadlines(state, base) {
  const wp = state.workplace;
  if (!wp) return [];
  const raws = [];
  const under5 = isUnder5(wp.scale);
  for (const e of state.employees) {
    const resigned = !!e.resignDate && e.resignDate < base;
    const empLink = `/owner/employees/${e.id}`;
    if (!resigned) {
      if (e.probationEnd) raws.push({ key: `probationEnd:${e.id}:${e.probationEnd}`, type: "probationEnd", title: `${e.alias} 수습 종료`, employee: e, date: e.probationEnd, origin: `수습 종료일 ${e.probationEnd}`, link: empLink, basis: "직원 등록값", ruleIds: ["minimumWage.probation"], actions: ["done"] });
      if (e.employmentType === "fixed" && e.contractEnd)
        raws.push({ key: `contractEnd:${e.id}:${e.contractEnd}`, type: "contractEnd", title: `${e.alias} 계약 만료`, employee: e, date: e.contractEnd, origin: `계약 종료일 ${e.contractEnd}`, link: empLink, basis: "직원 등록값 · 기간제법 제17조", actions: ["renewed", "ended", "unknown"] });
      if (e.isForeign && e.foreign?.expiry)
        raws.push({ key: `visaExpiry:${e.id}:${e.foreign.expiry}`, type: "visaExpiry", title: `${e.alias} 체류기간 만료`, employee: e, date: e.foreign.expiry, origin: `체류기간 만료일 ${e.foreign.expiry}`, link: empLink, basis: "외국인 정보 (출입국관리법 · 전문가 확인 권장)", actions: ["done"] });
      const hc = state.docRecords.find((r) => r.key === `E5:${e.id}` && (r.status === "done" || r.status === "stored"));
      if (hc?.expiry) {
        raws.push({ key: `healthCert:${e.id}:${hc.expiry}`, type: "healthCert", title: `${e.alias} 보건증 재검진`, employee: e, date: hc.expiry, origin: `보건증 유효기간 ${hc.expiry}`, link: `/owner/documents?item=E5&emp=${e.id}`, basis: "건강진단규칙 제2조", ruleIds: ["healthCertificate"], actions: ["done"], showFrom: addDays(hc.expiry, -30) });
      }
      if (e.insuranceMethod !== "alreadyDone") {
        const r = reportDeadlines(e.hireDate, e.hireDate);
        const rep = state.insuranceReports.find((x) => x.employeeId === e.id && x.phase === "acquisition");
        const done = !!rep && rep.status !== "none";
        raws.push({ key: `insAcquisition:${e.id}:${e.hireDate}`, type: "insAcquisition", title: `${e.alias} 4대보험 입사 신고`, employee: e, date: r.first, secondaryDate: r.others, secondaryLabel: `건강 ${fmtMD(r.health)} / 연금·고용·산재 ${fmtMD(r.others)}`, origin: `입사일 ${e.hireDate}`, link: `/owner/insurance?emp=${e.id}`, basis: "국민건강보험법 제8조② · 국민연금법 시행규칙 제6조① · 고용보험법 시행령 제7조①", ruleIds: ["insurance.reportDeadline"], actions: ["done"], autoDone: done });
      }
      const c = conditionAt(state.conditions, e.id, base);
      if (!(e.isForeign && e.foreign?.visa === "E-9") && weeklyHours(c) >= 15) {
        const oneYear = addYears(e.hireDate, 1);
        raws.push({ key: `severanceYear:${e.id}:${oneYear}`, type: "severanceYear", title: `${e.alias} 퇴직금 준비 (1년 되는 날)`, employee: e, date: oneYear, origin: `입사일 ${e.hireDate}`, link: empLink, basis: "퇴직급여법 제4조①", ruleIds: ["severance.basic"], actions: ["done"] });
      }
      if (c) {
        const nextJan = `${Number(base.slice(0, 4)) + 1}-01-01`;
        const mw = checkMinimumWage(c.hourlyWage, nextJan);
        const futureCond = conditionAt(state.conditions, e.id, nextJan);
        if (mw.status === "below" && futureCond && futureCond.hourlyWage < (mw.required ?? 0))
          raws.push({ key: `minWageTransition:${e.id}:${nextJan}`, type: "minWageTransition", title: `${e.alias} 최저임금 전환 — 시급 ${c.hourlyWage.toLocaleString("ko-KR")}원 < ${mw.required?.toLocaleString("ko-KR")}원`, employee: e, date: nextJan, origin: `${nextJan.slice(0, 4)}년 최저임금 고시`, link: `${empLink}?tab=conditions`, basis: "최저임금법 제6조", ruleIds: ["minimumWage.hourly"], actions: ["done"], showFrom: `${base.slice(0, 4)}-12-01` });
      }
      if (e.employmentType === "daily") {
        const d30 = addDays(e.hireDate, 29);
        raws.push({ key: `dailyRoster:${e.id}:${d30}`, type: "dailyRoster", title: `${e.alias} 근로자 명부 작성 (사용기간 30일)`, employee: e, date: d30, origin: `입사일 ${e.hireDate}`, link: `/owner/documents?item=E3&emp=${e.id}`, basis: "근로기준법 시행령 제21조", ruleIds: ["records.rosterException"], actions: ["done"] });
      }
      if (!under5 && e.employmentType === "fixed") {
        const d2 = addDays(addYears(e.hireDate, 2), -1);
        raws.push({ key: `fixedTerm2y:${e.id}:${d2}`, type: "fixedTerm2y", title: `${e.alias} 기간제 2년 도달`, employee: e, date: d2, origin: `최초 입사일 ${e.hireDate}`, link: empLink, basis: "기간제법 제4조", ruleIds: ["fixedTerm.maxYears"], actions: ["done"] });
      }
      if (!under5) {
        const la = leaveAccrual(state, e, base);
        if (la.applicable && la.promotion)
          raws.push({ key: `leavePromotion:${e.id}:${la.promotion.notifyFrom}`, type: "leavePromotion", title: `${e.alias} 연차 사용 촉진 서면 촉구`, employee: e, date: la.promotion.notifyTo, secondaryDate: la.promotion.designateBy, secondaryLabel: `촉구 ${fmtMD(la.promotion.notifyFrom)}~${fmtMD(la.promotion.notifyTo)} · 지정 ${fmtMD(la.promotion.designateBy)}까지`, origin: `연차 기간 ${la.currentYearStart}~${la.currentYearEnd}`, link: "/owner/work?tab=leave", basis: "근로기준법 제61조", ruleIds: ["annualLeave.promotion"], actions: ["done"] });
      }
    }
    if (e.resignDate) {
      const ld = lossDate(e.resignDate);
      const r = reportDeadlines(ld, ld);
      const rep = state.insuranceReports.find((x) => x.employeeId === e.id && x.phase === "loss");
      raws.push({ key: `insLoss:${e.id}:${e.resignDate}`, type: "insLoss", title: `${e.alias} 4대보험 퇴사(상실) 신고`, employee: e, date: r.first, secondaryDate: r.others, secondaryLabel: `건강 ${fmtMD(r.health)} / 연금·고용·산재 ${fmtMD(r.others)}`, origin: `퇴사일 ${e.resignDate} (상실일 ${ld})`, link: `/owner/insurance?emp=${e.id}`, basis: "국민건강보험법 제10조② · 징수법 제16조의10", ruleIds: ["insurance.reportDeadline"], actions: ["done"], autoDone: !!rep && rep.status !== "none" });
      const sev = resolveRule("severance.basic", e.resignDate);
      const payDays = sev.ok ? sev.value.paymentDays : 14;
      raws.push({ key: `severancePay:${e.id}:${e.resignDate}`, type: "severancePay", title: `${e.alias} 임금·퇴직금 지급 기한 (퇴사 후 ${payDays}일)`, employee: e, date: addDays(e.resignDate, payDays), origin: `퇴사일 ${e.resignDate}`, link: `/owner/offboarding/${e.id}`, basis: "근로기준법 제36조 · 퇴직급여법 제9조①", ruleIds: ["severance.basic"], actions: ["done"] });
      const ret = addYears(e.resignDate, 3);
      raws.push({ key: `retentionEnd:${e.id}:${ret}`, type: "retentionEnd", title: `${e.alias} 서류 3년 보관 종료`, employee: e, date: ret, origin: `퇴사일 ${e.resignDate}`, link: `/owner/documents?emp=${e.id}`, basis: "근로기준법 제42조 · 시행령 제22조②", ruleIds: ["records.retentionYears"], actions: ["done"] });
    }
  }
  if (state.employees.some((e) => !e.resignDate || e.resignDate >= base)) {
    const thisMonth = monthOf(base);
    for (const off of [-1, 0, 1]) {
      const ym2 = monthOf(addMonths(`${thisMonth}-01`, off));
      const workMonth = wp.payMonthBasis === "previous" ? monthOf(addMonths(`${ym2}-01`, -1)) : ym2;
      const p = payrollPeriodFor(wp, workMonth);
      const inPeriod = state.employees.filter((e) => e.hireDate <= p.to && (!e.resignDate || e.resignDate >= p.from));
      if (!inPeriod.length) continue;
      if (p.payDate < inPeriod.map((e) => e.registeredAt).sort()[0]) continue;
      const pr = state.payrolls.find((x) => x.month === workMonth);
      raws.push({ key: `payday:${workMonth}:${p.payDate}`, type: "payday", title: `${Number(workMonth.slice(5))}월분 급여 확정 · 임금명세서`, employee: null, date: p.payDate, origin: `사업장 설정 — 매달 ${wp.payDay}일, ${wp.payMonthBasis === "previous" ? "전월분" : "당월분"}`, recurring: true, link: `/owner/payroll?month=${workMonth}`, basis: "근로기준법 제43조 · 제48조", ruleIds: ["wageStatement.electronic"], actions: ["done"], autoDone: pr?.status === "confirmed" });
    }
  }
  const out = [];
  for (const r of raws) {
    if (r.showFrom && base < r.showFrom && diffDays(base, r.date) > 30) continue;
    const handled = state.deadlineActions.find((a) => a.key === r.key) ?? null;
    const days = diffDays(base, r.date);
    let status3;
    const autoDoneAction = r.autoDone ? { key: r.key, action: "done", at: "", date: base, note: "연결된 화면에서 처리됨" } : null;
    const h = handled ?? autoDoneAction;
    if (h && h.action !== "unknown") status3 = "done";
    else if (r.employee && r.employee.onboarding === "existing-pending" && r.date < r.employee.registeredAt) status3 = "onboarding";
    else if (days < 0) status3 = "overdue";
    else if (days <= 7) status3 = "due7";
    else if (days <= 30) status3 = "due30";
    else status3 = "later";
    const alerts = alertDates(r.date, !!r.recurring);
    out.push({
      key: r.key,
      type: r.type,
      title: r.title,
      employeeId: r.employee?.id ?? null,
      alias: r.employee?.alias ?? null,
      date: r.date,
      secondaryDate: r.secondaryDate ?? null,
      secondaryLabel: r.secondaryLabel ?? "",
      origin: r.origin,
      recurring: !!r.recurring,
      link: r.link,
      basis: r.basis,
      ruleIds: r.ruleIds ?? [],
      actions: r.actions ?? ["done"],
      handled: h,
      status: status3,
      days,
      dLabel: dDayLabel(days),
      alerts,
      nextAlert: status3 === "done" ? null : alerts.find((a) => a >= base) ?? null
    });
  }
  return out.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.key < b.key ? -1 : 1);
}
var esc = (s) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
function fold(line) {
  const out = [];
  let rest = line;
  while (rest.length > 60) {
    out.push(rest.slice(0, 60));
    rest = " " + rest.slice(60);
  }
  out.push(rest);
  return out.join("\r\n");
}
function buildIcs(deadlines, generatedAt = /* @__PURE__ */ new Date(), opts = {}) {
  const stamp = generatedAt.toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//saram-saemgak//KO", "CALSCALE:GREGORIAN", fold(`X-WR-CALNAME:${esc(opts.calName ?? "사람샘각 노무 기한")}`)];
  if (opts.subscription) lines.push("X-WR-TIMEZONE:Asia/Seoul", "REFRESH-INTERVAL;VALUE=DURATION:PT6H", "X-PUBLISHED-TTL:PT6H");
  const note = opts.subscription ? "사람샘각과 연결된 일정이에요. 기한이 바뀌면 캘린더가 다시 읽어 올 때 함께 바뀌어요." : "내려받은 시점의 사본이에요. 기한이 바뀌면 다시 내려받으세요.";
  for (const d of deadlines) {
    const ymd2 = d.date.replace(/-/g, "");
    const next = new Date(Date.UTC(Number(d.date.slice(0, 4)), Number(d.date.slice(5, 7)) - 1, Number(d.date.slice(8, 10)) + 1));
    const ymd22 = next.toISOString().slice(0, 10).replace(/-/g, "");
    lines.push("BEGIN:VEVENT");
    lines.push(`UID:${esc(d.key)}@ai-labor-service.local`);
    lines.push(`DTSTAMP:${stamp}`);
    lines.push(`DTSTART;VALUE=DATE:${ymd2}`);
    lines.push(`DTEND;VALUE=DATE:${ymd22}`);
    lines.push(fold(`SUMMARY:${esc(d.title)}`));
    lines.push(fold(`DESCRIPTION:${esc(`${d.secondaryLabel ? d.secondaryLabel + "\n" : ""}계산 근거: ${d.origin}
근거: ${d.basis}
${note}`)}`));
    const offsets = d.recurring ? [3, 0] : [30, 7, 3, 0];
    for (const o of offsets) {
      lines.push("BEGIN:VALARM", "ACTION:DISPLAY", fold(`DESCRIPTION:${esc(d.title)}`), o === 0 ? "TRIGGER:PT9H" : `TRIGGER:-P${o}D`, "END:VALARM");
    }
    lines.push("END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n") + "\r\n";
}
var CHECKLIST_ITEMS = [
  {
    id: "W1",
    title: "취업규칙 작성·신고",
    group: "workplace",
    kind: "서류",
    condition: "상시 10명 이상",
    cycle: "최초, 변경 시",
    basis: "근로기준법 제93조",
    penalty: "500만 원 이하 과태료 (제116조②2)",
    evidence: "article",
    plain: "근무 시간·임금·휴가 등 회사 규칙을 문서로 만들어 고용노동부에 신고해야 해요.",
    todo: ["표준 취업규칙 양식으로 작성", "관할 고용노동부에 신고"],
    retention: "변경 시까지",
    ruleIds: []
  },
  {
    id: "W2",
    title: "법령 주요 내용·취업규칙 게시 또는 비치",
    group: "workplace",
    kind: "게시·교육",
    condition: "상시 5명 이상",
    cycle: "상시",
    basis: "근로기준법 제14조",
    penalty: "500만 원 이하 과태료 (제116조②2)",
    evidence: "article",
    plain: "근로기준법 주요 내용을 직원이 볼 수 있는 곳에 붙이거나 비치해요.",
    todo: ["게시물 준비", "직원이 볼 수 있는 곳에 게시"],
    retention: "상시",
    ruleIds: ["scope.under5.appliedArticles"]
  },
  {
    id: "W3",
    title: "최저임금 게시 또는 고지",
    group: "workplace",
    kind: "게시·교육",
    condition: "직원 1명 이상 (동거 친족만 쓰는 사업 제외)",
    cycle: "매년",
    basis: "최저임금법 제11조, 제3조①",
    penalty: "100만 원 이하 과태료 (제31조①1)",
    evidence: "verified",
    plain: "올해 최저임금을 직원이 볼 수 있게 게시하거나 알려요.",
    todo: ["올해 최저임금 안내문 게시"],
    retention: "매년 갱신",
    ruleIds: ["minimumWage.hourly"]
  },
  {
    id: "W4",
    title: "성희롱 예방 교육 실시와 내용 게시",
    group: "workplace",
    kind: "게시·교육",
    condition: "직원 1명 이상. 상시 10명 미만은 교육자료 게시·배포로 가능",
    cycle: "연 1회 이상",
    basis: "남녀고용평등법 제13조, 시행령 제3조①④",
    penalty: "500만 원 이하 과태료 (제39조③1의2·1의3)",
    evidence: "verified",
    plain: "1년에 한 번 이상 성희롱 예방 교육을 하고 내용을 게시해요. 사장님도 함께 받아야 하고, 2026년 11월 27일부터는 법인 대표자·상급자도 교육 대상이에요.",
    todo: ["교육 실시 또는 자료 게시·배포(10명 미만)", "사장님·대표자·상급자 포함", "실시일 기록"],
    retention: "3년 권장",
    ruleIds: ["sexualHarassmentEducation"]
  },
  {
    id: "W5",
    title: "식품위생교육 (영업자)",
    group: "workplace",
    kind: "게시·교육",
    condition: "음식점·카페 영업자(사장님). 일반 종업원은 대상 아님",
    cycle: "매년 3시간",
    basis: "식품위생법 제41조, 시행규칙 제52조①",
    penalty: "100만 원 이하 과태료 (제101조④1)",
    evidence: "verified",
    plain: "사장님 본인이 매년 3시간 위생교육을 받아요. 직원은 대상이 아니에요.",
    todo: ["위생교육 기관에서 수강", "수료일 기록"],
    retention: "매년",
    ruleIds: ["foodHygieneEducation"]
  },
  {
    id: "E1",
    title: "근로계약서 작성·교부",
    group: "employee",
    kind: "서류",
    condition: "모든 직원",
    cycle: "근무 시작 전, 조건 변경 시",
    basis: "근로기준법 제17조",
    penalty: "500만 원 이하 벌금 (제114조1호)",
    evidence: "article",
    plain: "계약 내용을 적은 서면을 직원에게 줘야 합니다.",
    todo: ["등록값으로 채운 계약서 만들기", "서명 후 직원에게 교부, 실물은 사업장에 보관"],
    retention: "근로관계가 끝난 날부터 3년",
    ruleIds: ["fixedTerm.writtenTerms", "records.retentionYears"],
    makeable: "contract",
    reissue: "사업장 보관본을 복사해 다시 교부하세요."
  },
  {
    id: "E3",
    title: "근로자 명부 작성",
    group: "employee",
    kind: "서류",
    condition: "사용기간 30일 미만 일용근로자 외",
    cycle: "입사 시, 변경 시",
    basis: "근로기준법 제41조, 시행령 제20·21조",
    penalty: "500만 원 이하 과태료 (제116조②2)",
    evidence: "verified",
    plain: "직원별 인적사항·고용 정보를 명부로 작성해 보관해요. 이름은 출력할 때만 입력해요.",
    todo: ["명부 양식 출력", "이름 등은 출력할 때만 입력 (저장하지 않음)"],
    retention: "퇴직한 날부터 3년",
    ruleIds: ["records.rosterException"],
    makeable: "roster"
  },
  {
    id: "E4",
    title: "가족관계증명서·친권자(후견인) 동의서 비치",
    group: "employee",
    kind: "서류",
    condition: "18세 미만",
    cycle: "근무 시작 전",
    basis: "근로기준법 제66조",
    penalty: "500만 원 이하 과태료 (제116조②2)",
    evidence: "article",
    plain: "18세 미만 직원은 가족관계증명서와 친권자 동의서를 받아 사업장에 보관해요.",
    todo: ["직원에게 서류 요청 (문구 복사)", "받으면 [받음] 처리"],
    retention: "18세가 되는 날부터 3년",
    ruleIds: ["minor.limits"]
  },
  {
    id: "E5",
    title: "건강진단 결과서(보건증)",
    group: "employee",
    kind: "서류",
    condition: "식품을 조리·판매하는 일에 직접 종사 (완전 포장 식품의 운반·판매만 하면 제외)",
    cycle: "근무 시작 전, 매 1년",
    basis: "식품위생법 제40조, 시행규칙 제49조, 건강진단규칙 제2조",
    penalty: "300만 원 이하 과태료 (제101조③1)",
    evidence: "verified",
    plain: "음식을 다루는 직원은 근무 전에 보건증이 있어야 하고, 1년마다 다시 받아요.",
    todo: ["직원에게 보건증 요청", "검진일·유효기간 입력 (파일은 받지 않아요)"],
    retention: "유효기간 동안",
    ruleIds: ["healthCertificate"],
    reissue: "보건소에서 재발급받을 수 있어요."
  },
  {
    id: "M1",
    title: "임금대장 작성",
    group: "monthly",
    kind: "서류",
    condition: "모든 사업장. 상시 4명 이하는 근로일수·근로시간수 생략 가능",
    cycle: "임금 지급 때마다",
    basis: "근로기준법 제48조①, 시행령 제27조",
    penalty: "500만 원 이하 과태료 (제116조②2)",
    evidence: "article",
    plain: "급여를 줄 때마다 임금대장을 작성해요. 급여를 확정하면 자동으로 만들어져요.",
    todo: ["급여 화면에서 확정"],
    retention: "마지막 기재일부터 3년",
    ruleIds: ["records.retentionYears"]
  },
  {
    id: "M2",
    title: "임금명세서 교부",
    group: "monthly",
    kind: "서류",
    condition: "모든 직원. 규모 예외 없음",
    cycle: "임금 지급 때마다",
    basis: "근로기준법 제48조②, 시행령 제27조의2",
    penalty: "500만 원 이하 과태료 (제116조②2)",
    evidence: "verified",
    plain: "급여를 줄 때 명세서를 줘야 해요. 앱으로 교부하면 직원이 열어본 시각이 수령 확인으로 남아요.",
    todo: ["급여 확정 → 앱 교부 또는 출력"],
    retention: "보관 권장 (3년 보존 목록에는 없음)",
    ruleIds: ["wageStatement.electronic"]
  },
  {
    id: "S3",
    title: "연차 사용 촉진 (서면 촉구·지정 통보)",
    group: "event",
    kind: "서류",
    condition: "상시 5명 이상",
    cycle: "연차 기간 끝나기 6개월 전",
    basis: "근로기준법 제61조",
    penalty: "촉진하지 않으면 미사용 연차 수당 지급 의무",
    evidence: "verified",
    plain: "연차를 다 쓰도록 서면으로 촉구하면 남은 연차 수당 의무가 줄어들 수 있어요.",
    todo: ["기한 화면의 촉진 시점 확인", "서면 촉구"],
    retention: "3년",
    ruleIds: ["annualLeave.promotion"]
  },
  {
    id: "F1",
    title: "체류자격·근무처 제한 확인",
    group: "foreign",
    kind: "서류",
    condition: "모든 외국인",
    cycle: "채용 시, 변경 시",
    basis: "출입국관리법 제18조 (전문가 확인 권장)",
    penalty: "과태료는 전문가와 확인해 주세요",
    evidence: "todo",
    plain: "체류자격으로 이 일을 할 수 있는지 확인해요. 외국인등록증 사본은 받지 않아요.",
    todo: ["체류자격·만료일 확인", "확인한 날짜만 기록"],
    retention: "—",
    ruleIds: []
  },
  {
    id: "F2",
    title: "시간제취업 허가 확인",
    group: "foreign",
    kind: "서류",
    condition: "D-2, D-4",
    cycle: "근무 시작 전",
    basis: "출입국관리법 제20조, 하이코리아 매뉴얼 (전문가 확인 권장)",
    penalty: "과태료는 전문가와 확인해 주세요",
    evidence: "todo",
    plain: "유학·연수 비자는 시간제취업 허가가 있어야 일할 수 있어요.",
    todo: ["허가 여부·허가 시간 확인", "직원 정보에 입력"],
    retention: "—",
    ruleIds: []
  },
  {
    id: "F3",
    title: "고용·퇴직 등 변동 신고",
    group: "foreign",
    kind: "서류",
    condition: "신고 대상 외국인",
    cycle: "변동 시",
    basis: "출입국관리법 제19조 (전문가 확인 권장)",
    penalty: "과태료는 전문가와 확인해 주세요",
    evidence: "todo",
    plain: "외국인 직원의 고용·퇴직 변동을 신고해야 할 수 있어요. 대상과 기한은 확인이 필요해요.",
    todo: ["신고 대상 여부 확인"],
    retention: "—",
    ruleIds: []
  },
  {
    id: "F4",
    title: "외국인고용법 표준근로계약서",
    group: "foreign",
    kind: "서류",
    condition: "E-9",
    cycle: "채용 시",
    basis: "외국인고용법 제9조①",
    penalty: "—",
    evidence: "verified",
    plain: "E-9 직원은 외국인고용법상 표준근로계약서를 써요.",
    todo: ["서식 확인", "작성·교부"],
    retention: "3년",
    ruleIds: []
  }
];
var ITEM_BY_ID = new Map(CHECKLIST_ITEMS.map((i) => [i.id, i]));
function activeEmployees(state, date) {
  return state.employees.filter((e) => !e.resignDate || e.resignDate >= date);
}
function contractKind(e, c) {
  if (e.ageBand === "under18") return "연소근로자 표준근로계약서";
  if (e.isForeign && e.foreign?.visa === "E-9") return "외국인고용법 표준근로계약서";
  if (c && !c.variable && weeklyHours(c) < 40) return e.employmentType === "fixed" ? "단시간근로자 표준근로계약서 (기간 있음)" : "단시간근로자 표준근로계약서";
  if (e.employmentType === "fixed") return "표준근로계약서 (기간 있음)";
  return "표준근로계약서 (기간 없음)";
}
function recordFor(state, key2) {
  return state.docRecords.find((r) => r.key === key2) ?? null;
}
function levelForDue(due, base, e) {
  if (e && e.onboarding === "existing-pending" && due < e.registeredAt) return { level: null, text: "기존 직원 — 한 번에 체크로 정리", onboarding: true };
  const d = diffDays(base, due);
  if (d <= 0) return { level: "risk", text: due < base ? "입사일 지남" : "오늘까지", onboarding: false };
  if (d <= 3) return { level: "soon", text: `D-${d}`, onboarding: false };
  return { level: null, text: `D-${d}`, onboarding: false };
}
function computeChecklist(state, base) {
  const wp = state.workplace;
  if (!wp) return [];
  const rows = [];
  const emps = activeEmployees(state, base);
  const count = emps.length;
  const scale = wp.scale;
  const mk = (item, partial) => ({
    key: item.id,
    item,
    title: item.title,
    employeeId: null,
    alias: null,
    conditionId: null,
    applies: true,
    naReason: "",
    boundaryHint: "",
    status: "todo",
    level: null,
    levelText: "",
    dueDate: null,
    record: null,
    contractKind: null,
    link: `/owner/documents?item=${item.id}`,
    ...partial
  });
  const applyRecord = (row) => {
    const rec = recordFor(state, row.key);
    row.record = rec;
    if (!row.applies) {
      row.status = "na";
      row.level = null;
      return row;
    }
    if (rec) {
      row.status = rec.status === "na" ? "na" : rec.status === "stored" ? "stored" : "done";
      if (rec.status === "na") row.naReason = rec.naReason;
      row.level = null;
      row.levelText = rec.doneAt ? `${rec.doneAt} 완료` : "완료";
    }
    return row;
  };
  const itm = (id) => ITEM_BY_ID.get(id);
  rows.push(applyRecord(mk(itm("W1"), { applies: scale === "10+", naReason: "상시 10명 이상부터 작성·신고 의무가 있어요 (근로기준법 제93조)", boundaryHint: scale === "5-9" ? "직원이 늘어 10명 이상이 되면 추가돼요" : "" })));
  rows.push(applyRecord(mk(itm("W2"), { applies: !isUnder5(scale), naReason: "1~4명 사업장은 제14조가 적용되지 않아요 (근로기준법 시행령 별표 1)", boundaryHint: isUnder5(scale) ? "직원이 늘어 5명 이상이 되면 추가돼요" : "" })));
  const anyEmp = count > 0 && !wp.familyOnly;
  const yearly = (row, months) => {
    if (row.status === "done" && row.record?.doneAt && diffDays(row.record.doneAt, base) > months * 30.4) {
      row.status = "todo";
      row.levelText = `지난 실시 ${row.record.doneAt} — 다시 할 때예요`;
    }
    if (row.status === "todo" && row.applies) {
      row.level = "check";
      if (!row.levelText) row.levelText = "실시 기록 없음";
    }
    return row;
  };
  rows.push(yearly(applyRecord(mk(itm("W3"), { applies: anyEmp, naReason: wp.familyOnly ? "동거하는 친족만 사용하는 사업장은 제외" : "직원이 생기면 추가돼요" })), 12));
  rows.push(yearly(applyRecord(mk(itm("W4"), { applies: anyEmp, naReason: "직원이 생기면 추가돼요", title: count && scale !== "10+" ? "성희롱 예방 교육 (10명 미만: 자료 게시·배포 가능)" : itm("W4").title })), 12));
  rows.push(yearly(applyRecord(mk(itm("W5"), { applies: wp.industry === "food", naReason: "음식점·카페 영업자만 대상이에요" })), 12));
  for (const e of emps) {
    const hist = conditionHistory(state.conditions, e.id);
    hist.forEach((c, idx) => {
      const isChange = idx > 0;
      const due = isChange ? c.effectiveFrom : e.hireDate;
      const row = mk(itm("E1"), {
        key: `E1:${e.id}:${c.id}`,
        title: isChange ? `변경 계약서 작성·교부 (${c.effectiveFrom} 적용)` : "근로계약서 작성·교부",
        employeeId: e.id,
        alias: e.alias,
        conditionId: c.id,
        dueDate: due,
        contractKind: contractKind(e, c),
        link: `/owner/documents?item=E1&emp=${e.id}&cond=${c.id}`
      });
      applyRecord(row);
      if (row.status === "todo") {
        const lv = levelForDue(due, base, e);
        row.level = lv.level;
        row.levelText = isChange ? `조건 변경 (${lv.text})` : lv.text;
        if (lv.onboarding) row.status = "onboarding";
        if (c.variable && row.level === null) {
          row.level = "check";
          row.levelText = "매주 달라요 — 근로일별 시간을 채울 수 없어 확인 필요";
        }
      }
      rows.push(row);
    });
    {
      const daily = e.employmentType === "daily";
      const usedDays = diffDays(e.hireDate, base) + 1;
      const applies = !daily || usedDays >= 30;
      const row = mk(itm("E3"), { key: `E3:${e.id}`, employeeId: e.id, alias: e.alias, applies, naReason: "사용기간 30일 미만 일용근로자는 작성 생략 가능 (시행령 제21조) — 30일이 되면 추가돼요", dueDate: daily ? null : e.hireDate });
      applyRecord(row);
      if (row.status === "todo" && row.dueDate) {
        const lv = levelForDue(row.dueDate, base, e);
        row.level = lv.level;
        row.levelText = lv.text;
        if (lv.onboarding) row.status = "onboarding";
      } else if (row.status === "todo") {
        row.level = "soon";
        row.levelText = "하루 단위 고용 30일 도달";
      }
      rows.push(row);
    }
    {
      const row = mk(itm("E4"), { key: `E4:${e.id}`, employeeId: e.id, alias: e.alias, applies: e.ageBand === "under18", naReason: "18세 미만 직원만", dueDate: e.hireDate });
      applyRecord(row);
      if (row.status === "todo" && row.applies) {
        const lv = levelForDue(e.hireDate, base, e);
        row.level = lv.level;
        row.levelText = lv.text;
        if (lv.onboarding) row.status = "onboarding";
      }
      rows.push(row);
    }
    {
      const applies = wp.industry === "food" && e.foodHandler;
      const row = mk(itm("E5"), { key: `E5:${e.id}`, employeeId: e.id, alias: e.alias, applies, naReason: wp.industry !== "food" ? "음식점·카페 업종만" : "식품을 직접 다루지 않는 직원 (등록 정보 기준)", dueDate: e.hireDate });
      applyRecord(row);
      if (row.applies) {
        if (row.status === "todo") {
          const lv = levelForDue(e.hireDate, base, e);
          row.level = lv.level;
          row.levelText = lv.text;
          if (lv.onboarding) row.status = "onboarding";
        } else if (row.status === "done" || row.status === "stored") {
          const exp = row.record?.expiry;
          if (!exp) {
            row.level = "check";
            row.levelText = "유효기간 입력 필요";
          } else {
            const d = diffDays(base, exp);
            row.dueDate = exp;
            if (d < 0) {
              row.level = "risk";
              row.levelText = `유효기간 지남 (${exp})`;
            } else if (d <= 30) {
              row.level = "soon";
              row.levelText = `유효기간 D-${d} — 재검진 시기`;
            } else row.levelText = `유효기간 ${exp}`;
          }
        }
      }
      rows.push(row);
    }
    if (e.isForeign && e.foreign) {
      const f = e.foreign;
      const f1 = applyRecord(mk(itm("F1"), { key: `F1:${e.id}`, employeeId: e.id, alias: e.alias }));
      if (f.checkedAt) {
        f1.status = "done";
        f1.levelText = `${f.checkedAt} 확인`;
      } else if (f1.status === "todo") {
        f1.level = "check";
        f1.levelText = "확인 필요";
      }
      rows.push(f1);
      if (f.visa === "D-2" || f.visa === "D-4") {
        const f2 = mk(itm("F2"), { key: `F2:${e.id}`, employeeId: e.id, alias: e.alias });
        if (f.permitted === true && f.permitHours != null) {
          f2.status = "done";
          f2.levelText = `허가 ${f.permitHours}시간`;
        } else {
          f2.level = f.permitted === false ? "risk" : "check";
          f2.levelText = f.permitted === false ? "허가 전 — 근무 시작 전 확인 필요" : "허가 여부·시간 입력 필요";
        }
        rows.push(f2);
      }
      const f3 = applyRecord(mk(itm("F3"), { key: `F3:${e.id}`, employeeId: e.id, alias: e.alias }));
      if (f3.status === "todo") {
        f3.level = "check";
        f3.levelText = "대상·기한 전문가 확인 필요";
      }
      rows.push(f3);
      if (f.visa === "E-9") {
        const f4 = applyRecord(mk(itm("F4"), { key: `F4:${e.id}`, employeeId: e.id, alias: e.alias, dueDate: e.hireDate }));
        if (f4.status === "todo") {
          const lv = levelForDue(e.hireDate, base, e);
          f4.level = lv.level ?? "check";
          f4.levelText = lv.text;
        }
        rows.push(f4);
      }
    }
  }
  if (count > 0) {
    const months = recentPayMonths(state, base);
    for (const m of months) {
      const p = state.payrolls.find((x) => x.month === m.month);
      const confirmed = p?.status === "confirmed";
      const delivered = confirmed && emps.every((e) => state.statements.some((s) => s.payrollId === p.id && s.employeeId === e.id) || !p.confirmedLines?.some((l) => l.employeeId === e.id));
      for (const [id, done] of [["M1", confirmed], ["M2", delivered]]) {
        const row = mk(itm(id), { key: `${id}:${m.month}`, title: `${Number(m.month.slice(5))}월분 ${itm(id).title}`, dueDate: m.payDate, link: `/owner/payroll?month=${m.month}` });
        if (done) {
          row.status = "done";
          row.levelText = id === "M1" ? `${localDate(p.confirmedAt)} 확정` : "교부함";
        } else {
          const d = diffDays(base, m.payDate);
          row.level = d < 0 ? "risk" : d <= 3 ? "soon" : null;
          row.levelText = d < 0 ? `지급일 지남 (${m.payDate})` : `지급일 ${m.payDate} · D-${d}`;
        }
        rows.push(row);
      }
    }
  }
  rows.push(applyRecord(mk(itm("S3"), { applies: !isUnder5(scale), naReason: "1~4명 사업장은 연차 규정이 적용되지 않아요", link: "/owner/deadlines" })));
  return rows;
}
function recentPayMonths(state, base) {
  const wp = state.workplace;
  if (!wp) return [];
  const out = [];
  const thisMonth = monthOf(base);
  for (const offset of [-2, -1, 0, 1]) {
    const [y, m] = thisMonth.split("-").map(Number);
    const total = y * 12 + (m - 1) + offset;
    const ym2 = `${Math.floor(total / 12)}-${String(total % 12 + 1).padStart(2, "0")}`;
    const p = payrollPeriodFor(wp, ym2);
    out.push({ month: ym2, payDate: p.payDate });
  }
  const past = out.filter((o) => o.payDate <= base);
  const future = out.filter((o) => o.payDate > base);
  const lastPast = past.slice(-1).filter((o) => {
    const per = payrollPeriodFor(wp, o.month);
    const emps = state.employees.filter((e) => e.hireDate <= per.to && (!e.resignDate || e.resignDate >= per.from));
    return emps.length > 0 && per.payDate >= emps.map((e) => e.registeredAt).sort()[0];
  });
  const unconfirmedPast = past.filter((o) => {
    const per = payrollPeriodFor(wp, o.month);
    const emps = state.employees.filter((e) => e.hireDate <= per.to && (!e.resignDate || e.resignDate >= per.from));
    return state.payrolls.find((p) => p.month === o.month)?.status !== "confirmed" && emps.length > 0 && per.payDate >= emps.map((e) => e.registeredAt).sort()[0];
  });
  const set = /* @__PURE__ */ new Map();
  for (const o of [...unconfirmedPast, ...lastPast, ...future.slice(0, 1)]) set.set(o.month, o);
  return Array.from(set.values()).sort((a, b) => a.month < b.month ? -1 : 1);
}
var activeEmps = (s, base) => s.employees.filter((e) => !e.resignDate || e.resignDate >= base);
var RISK_QUESTIONS = [
  { id: "R1", no: 1, text: "휴게시간을 근무 중에 실제로 쉬게 하시나요?", dangerAnswer: "no", risk: "쉰 시간도 근무로 계산돼 임금 차액을 청구받을 수 있어요", action: "근무 일정에 휴게시간 반영 (2026.12.10부터 4시간 근무는 직원이 요청하면 생략 가능 — 요청 기록 남기기)", actionLink: "/owner/work", expert: false, basis: "근로기준법 제54조", visible: (s, b) => activeEmps(s, b).length > 0 },
  { id: "R2", no: 2, text: "주 15시간 이상 직원에게 주휴수당을 주시나요?", dangerAnswer: "no", risk: "퇴사 후 밀린 주휴수당을 한꺼번에 청구받을 수 있어요", action: "급여 화면에서 주휴수당 계산", actionLink: "/owner/payroll", expert: false, basis: "근로기준법 제55조", visible: (s, b) => activeEmps(s, b).some((e) => weeklyHours(conditionAt(s.conditions, e.id, b)) >= 15) },
  { id: "R3", no: 3, text: "수습 기간에 최저임금보다 적게 주시나요?", dangerAnswer: "yes", risk: "감액 조건이 맞지 않으면 차액이 체불이 돼요", action: "노무 전문가와 확인", actionLink: "/owner/consult?topic=수습 감액", expert: true, basis: "최저임금법 제5조", visible: (s, b) => activeEmps(s, b).some((e) => !!e.probationEnd && e.probationEnd >= b) },
  { id: "R4", no: 4, text: "지각 벌금이나 파손 비용을 월급에서 빼시나요?", dangerAnswer: "yes", risk: "뺀 금액이 체불로 인정될 수 있어요", action: "노무 전문가와 확인", actionLink: "/owner/consult?topic=임금 공제", expert: true, basis: "근로기준법 제20조, 제43조", visible: () => true },
  { id: "R5", no: 5, text: "월급을 정해진 날에 한 번에 다 주시나요?", dangerAnswer: "no", risk: "체불 진정 대상이 될 수 있어요", action: "급여일 알림 확인 (기한 화면)", actionLink: "/owner/deadlines", expert: false, basis: "근로기준법 제43조", visible: () => true },
  { id: "R6", no: 6, text: "계약서와 다른 요일·시간으로 자주 일을 시키시나요?", dangerAnswer: "yes", risk: "분쟁 때 계약서가 불리한 증거가 돼요", action: "변경 계약서 만들기", actionLink: "/owner/documents?item=E1", expert: false, basis: "근로기준법 제17조", visible: () => true },
  { id: "R7", no: 7, text: "연장근무를 직원과 미리 합의하시나요?", dangerAnswer: "no", risk: "한도(주 12시간)를 넘기면 처벌 대상이에요", action: "근무 일정에서 주간 시간 확인", actionLink: "/owner/work", expert: false, basis: "근로기준법 제53조 (1~4명은 시행령 별표 1에 제53조 없음)", under5Info: "1~4명 사업장은 법적 의무가 아니에요. 권장 사항으로 안내해요.", visible: () => true },
  { id: "R8", no: 8, text: "직원을 내보낼 때 30일 전에 알리시나요?", dangerAnswer: "no", risk: "30일분 통상임금(예고수당) 청구, 5명 이상은 서면 통지·부당해고 다툼", action: "노무 전문가와 확인", actionLink: "/owner/consult?topic=해고 예고", expert: true, basis: "근로기준법 제26조(1~4명 포함), 제27조(5명 이상)", visible: () => true },
  { id: "R9", no: 9, text: "괴롭힘 신고가 들어오면 처리 방법을 정해 두셨나요?", dangerAnswer: "no", risk: "신고 후 조치를 안 하면 사장님 책임(과태료)", action: "노무 전문가와 확인", actionLink: "/owner/consult?topic=직장 내 괴롭힘", expert: true, basis: "근로기준법 제76조의2·3 (1~4명은 별표 1 제6장에 제76조만 있음, 팀원 의견은 적용 — 11.26 직전 재확인)", under5Info: "1~4명 사업장은 법적 의무가 아니에요(시행령 별표 1). 정부가 적용 확대를 추진 중이라 권장으로 안내해요.", visible: () => true },
  { id: "R10", no: 10, text: "퇴사자 임금·퇴직금을 14일 안에 정산하시나요?", dangerAnswer: "no", risk: "지연 시 체불 진정 대상이에요", action: "퇴사 처리 화면", actionLink: "/owner/employees", expert: false, basis: "근로기준법 제36조", visible: () => true },
  { id: "R11", no: 11, text: "18세 미만 직원에게 밤 10시 이후나 휴일에 일을 시키시나요?", dangerAnswer: "yes", risk: "본인 동의와 고용노동부장관 인가가 필요해요", action: "근무 일정 확인 · 전문가 확인", actionLink: "/owner/work", expert: true, basis: "근로기준법 제70조②", visible: (s, b) => activeEmps(s, b).some((e) => e.ageBand === "under18") }
];
function evaluateRisk(state, base) {
  const scale = state.workplace?.scale ?? "1-4";
  const under5 = isUnder5(scale);
  const rows = [];
  for (const q of RISK_QUESTIONS) {
    if (!q.visible(state, base)) continue;
    const a = state.riskAnswers.find((x) => x.questionId === q.id) ?? null;
    let result = "unanswered";
    let text2 = "";
    if (a) {
      const stale = addMonths(a.answeredAt, 6) <= base || a.scaleAtAnswer !== scale;
      if (stale) {
        result = "stale";
        text2 = a.scaleAtAnswer !== scale ? "규모 구간이 바뀌어 다시 확인해요" : "6개월이 지나 다시 확인해요";
      } else if (a.answer === "unknown") {
        result = "check";
        text2 = "잘 모르겠어요 — 확인 필요";
      } else if (a.answer === q.dangerAnswer) {
        if (under5 && q.under5Info) {
          result = "info";
          text2 = q.under5Info;
        } else {
          result = "risk";
          text2 = q.risk;
        }
      } else {
        result = "ok";
        text2 = "";
      }
    }
    rows.push({ q, answer: a, result, text: text2 });
  }
  const answered = rows.filter((r) => r.answer && r.result !== "stale").length;
  return { rows, answered, total: rows.length, riskCount: rows.filter((r) => r.result === "risk").length, checkCount: rows.filter((r) => r.result === "check").length };
}
var VISA_GUIDE = {
  "D-2": "유학 — 시간제취업 허가 여부·허가 시간, 다른 사업장 주당 시간 합계 확인",
  "D-4": "연수 — 시간제취업 허가 여부·허가 시간 확인",
  "E-9": "고용허가 — 허용 업종·근무처 제한 확인, 외국인고용법 표준근로계약서, 출국만기보험",
  "H-2": "방문취업 — 취업 제한 업종 확인 (F-4 통합 여부는 전문가와 확인)",
  "F-4": "재외동포 — 취업 제한 업종 확인",
  other: "기타 — 확인 필요"
};
function foreignSignal(state, e, baseDate) {
  if (!e.isForeign || !e.foreign) return null;
  const f = e.foreign;
  const items = [];
  if (f.expiry) {
    const d = diffDays(baseDate, f.expiry);
    if (d < 0) items.push({ signal: "risk", text: `체류기간 만료일이 지났어요 (${f.expiry})` });
    else if (d <= 30) items.push({ signal: "check", text: `체류기간 만료 D-${d} — 연장 여부 확인 (알림은 연장·허가를 대신하지 않아요)` });
    else items.push({ signal: "ok", text: `체류기간 ${f.expiry}까지` });
  } else items.push({ signal: "check", text: "체류기간 만료일 입력 필요" });
  if (f.visa === "D-2" || f.visa === "D-4") {
    if (f.permitted === false) items.push({ signal: "risk", text: "시간제취업 허가 전 — 근무 시작 전에 확인이 필요해요" });
    else if (f.permitted === null) items.push({ signal: "check", text: "시간제취업 허가 여부 확인 필요" });
    else {
      const wh = weeklyHours(conditionAt(state.conditions, e.id, baseDate));
      if (f.permitHours == null) items.push({ signal: "check", text: "허가 시간 입력 필요 (허가서에 적힌 주당 시간)" });
      else if (wh + (f.otherWorkplaceHours || 0) > f.permitHours) items.push({ signal: "risk", text: `주 ${wh.toFixed(1)}시간 + 다른 사업장 ${f.otherWorkplaceHours}시간이 허가 ${f.permitHours}시간을 넘어요` });
      else items.push({ signal: "ok", text: `허가 ${f.permitHours}시간 이내 (주 ${wh.toFixed(1)}시간 + 다른 사업장 ${f.otherWorkplaceHours}시간)` });
    }
  } else if (f.checkedAt) {
    items.push({ signal: "ok", text: `체류자격·근무처 확인함 (${f.checkedAt})` });
  } else {
    items.push({ signal: "check", text: VISA_GUIDE[f.visa] ?? VISA_GUIDE.other });
  }
  const signal = items.some((i) => i.signal === "risk") ? "risk" : items.some((i) => i.signal === "check") ? "check" : "ok";
  return { signal, items };
}
var ORDER = { risk: 0, soon: 1, check: 2 };
function computeTodos(state, base) {
  const out = [];
  if (!state.workplace) return out;
  const alias = (id) => state.employees.find((e) => e.id === id)?.alias ?? "";
  for (const r of computeChecklist(state, base)) {
    if (!r.level || r.status === "done" || r.status === "na" || r.status === "onboarding") continue;
    out.push({ id: `doc:${r.key}`, level: r.level, area: r.item.group === "monthly" ? "임금" : r.item.group === "foreign" ? "외국인" : "서류", title: `${r.alias ? r.alias + " " : ""}${r.title}${r.levelText ? ` (${r.levelText})` : ""}`, badge: r.level === "risk" ? "위험" : r.level === "soon" ? r.levelText.match(/D-\d+/)?.[0] ?? "임박" : "확인", basis: r.item.basis, link: r.link, date: r.dueDate, employeeId: r.employeeId });
  }
  for (const d of computeDeadlines(state, base)) {
    if (d.status === "overdue" || d.status === "due7") {
      if (d.type === "payday" && out.some((t) => t.id.startsWith("doc:M"))) continue;
      out.push({ id: `dl:${d.key}`, level: d.status === "overdue" ? "risk" : "soon", area: d.type.startsWith("ins") || d.type.startsWith("severance") ? "보험·퇴직금" : d.type === "visaExpiry" ? "외국인" : d.type === "payday" ? "임금" : "기한", title: `${d.title}${d.secondaryLabel ? ` · ${d.secondaryLabel}` : ""}`, badge: d.status === "overdue" ? "위험" : d.dLabel, basis: d.basis, link: d.link, date: d.date, employeeId: d.employeeId });
    }
  }
  for (const e of state.employees) {
    if (e.resignDate && e.resignDate < base) continue;
    if (e.insuranceMethod === "notYet") out.push({ id: `ins:${e.id}`, level: "risk", area: "보험·퇴직금", title: `${e.alias} 4대보험 처리 · 아직 안 함`, badge: "위험", basis: "4대보험 취득 신고", link: `/owner/insurance?emp=${e.id}`, date: null, employeeId: e.id });
    if (e.onboarding === "existing-pending") out.push({ id: `onb:${e.id}`, level: "check", area: "직원", title: `${e.alias} 있는 서류·보험·지난 기한 한 번에 체크하기`, badge: "정리", basis: "기존 직원 입구", link: `/owner/employees/${e.id}/onboarding`, date: null, employeeId: e.id });
    const disp = e.conditionAcks.find((a) => a.status === "disputed" && !a.resolvedAt);
    if (disp) out.push({ id: `ack:${e.id}`, level: "check", area: "직원", title: `${e.alias} 근로조건에 "다른 점이 있어요": ${disp.memo}`, badge: "확인", basis: "직원 근로조건 확인", link: `/owner/employees/${e.id}`, date: null, employeeId: e.id });
    const fs = foreignSignal(state, e, base);
    if (fs && fs.signal === "risk") out.push({ id: `fx:${e.id}`, level: "risk", area: "외국인", title: `${e.alias} 외국인 신호등 위험: ${fs.items.find((i) => i.signal === "risk")?.text}`, badge: "위험", basis: "외국인 고용 확인", link: `/owner/employees/${e.id}`, date: null, employeeId: e.id });
    if (contractDriftWeeks(state, e, base) >= 3) out.push({ id: `drift:${e.id}`, level: "check", area: "근무", title: `${e.alias} 최근 4주 중 3주 이상 계약 시간과 달라요 — 변경 계약서를 만들까요?`, badge: "확인", basis: "근로기준법 제17조", link: `/owner/employees/${e.id}?tab=conditions`, date: null, employeeId: e.id });
  }
  for (const a of state.attendance.filter((x) => x.status !== "confirmed" && !(x.status === "pending" && !x.original.clockOut && x.date >= base))) {
    out.push({ id: `att:${a.id}`, level: "check", area: "근무", title: `${alias(a.employeeId)} ${a.date.slice(5)} 출퇴근 확인 대기 · ${a.reason}`, badge: "확인", basis: "사장님이 확정한 시간만 급여에 반영", link: `/owner/work?tab=attendance&record=${a.id}`, date: a.date, employeeId: a.employeeId });
  }
  for (const ed of state.attendanceEdits.filter((x) => x.employeeResponse?.status === "disputed")) {
    const rec = state.attendance.find((r) => r.id === ed.recordId);
    const resolved = state.attendanceEdits.some((x) => x.recordId === ed.recordId && x.at > ed.at);
    if (rec && !resolved) out.push({ id: `disp:${ed.id}`, level: "check", area: "근무", title: `${alias(rec.employeeId)} 출퇴근 수정에 "다른 점이 있어요": ${ed.employeeResponse.memo}`, badge: "확인", basis: "근무 기록 수정 이력", link: `/owner/work?tab=attendance&record=${rec.id}`, date: rec.date, employeeId: rec.employeeId });
  }
  for (const s of state.substitutions.filter((x) => x.status === "applied")) out.push({ id: `sub:${s.id}`, level: "check", area: "근무", title: `${s.date.slice(5)} 대타 승인 대기 (${alias(s.fromEmployeeId)} → ${alias(s.toEmployeeId)})`, badge: "승인", basis: "대타", link: "/owner/work?tab=subs", date: s.date, employeeId: s.fromEmployeeId });
  for (const l of state.leaveRequests.filter((x) => x.status === "requested")) out.push({ id: `lv:${l.id}`, level: "check", area: "근무", title: `${alias(l.employeeId)} 연차 신청 ${l.date.slice(5)}${l.hours ? ` ${l.hours}시간` : ""}`, badge: "승인", basis: "근로기준법 제60조", link: "/owner/work?tab=leave", date: l.date, employeeId: l.employeeId });
  for (const r of state.docRequests.filter((x) => x.status === "requested")) {
    const d = diffDays(base, r.dueDate);
    if (d <= 3) out.push({ id: `req:${r.id}`, level: d < 0 ? "risk" : "soon", area: "서류", title: `${alias(r.employeeId)} ${r.customName} 요청 기한 ${r.dueDate.slice(5)}`, badge: d < 0 ? "지남" : dDayLabel(d), basis: "서류 요청", link: "/owner/documents?tab=requests", date: r.dueDate, employeeId: r.employeeId });
  }
  const risk = evaluateRisk(state, base);
  for (const r of risk.rows.filter((x) => x.result === "risk" || x.result === "check")) out.push({ id: `risk:${r.q.id}`, level: r.result === "risk" ? "risk" : "check", area: "점검", title: `위험 점검 ${r.q.no}번: ${r.text}`, badge: r.result === "risk" ? "위험" : "확인", basis: r.q.basis, link: r.q.expert ? r.q.actionLink : `/owner/risk#${r.q.id}`, date: null, employeeId: null });
  const seen = /* @__PURE__ */ new Set();
  return out.filter((t) => seen.has(t.id) ? false : (seen.add(t.id), true)).sort((a, b) => ORDER[a.level] - ORDER[b.level] || (a.date ?? "9999").localeCompare(b.date ?? "9999"));
}
function areaCounts(todos) {
  const c = { 서류: 0, 임금: 0, "보험·퇴직금": 0, 기한: 0, 외국인: 0, 근무: 0, 점검: 0, 직원: 0 };
  for (const t of todos) if (t.level !== "check" || t.area === "점검") c[t.area]++;
  return c;
}
var FAQS = [
  {
    id: "FAQ1",
    q: "5명 미만 사업장은 뭐가 다른가요?",
    keywords: ["5명", "5인", "미만", "1~4명", "4명", "소규모", "가산", "적용"],
    oneLine: "연장·야간·휴일 가산, 공휴일 유급, 연차, 해고 서면 통지, 괴롭힘 조치 의무 등이 적용되지 않아요. 최저임금·주휴수당·퇴직금·해고 예고는 똑같이 적용돼요.",
    todo: ["사업장 설정의 규모 구간이 맞는지 확인", '급여 화면의 "가산이 0원인 이유" 확인'],
    ruleIds: ["scope.under5.appliedArticles"],
    basis: "근로기준법 시행령 별표 1",
    expert: false
  },
  {
    id: "FAQ2",
    q: "주휴수당은 누구에게 줘야 하나요?",
    keywords: ["주휴", "주휴수당", "15시간", "개근"],
    oneLine: "4주 평균 주 15시간 이상 일하고, 그 주 정해진 근무일을 모두 나온 직원에게 줘요. 1~4명 사업장도 적용돼요.",
    todo: ["직원별 주 소정근로시간 확인", "급여 화면의 주휴수당 계산 근거 확인"],
    ruleIds: ["weeklyHoliday.minWeeklyHours", "weeklyHoliday.paidHours"],
    basis: "근로기준법 제55조①, 제18조③, 시행령 제30조①",
    expert: false
  },
  {
    id: "FAQ3",
    q: "수습 중인 직원에게 월급을 덜 줘도 되나요?",
    keywords: ["수습", "감액", "90%", "덜", "적게"],
    oneLine: "1년 이상 계약, 수습 3개월 이내, 단순노무 직종이 아닐 때만 최저임금의 10%까지 줄일 수 있어요. 음식점·카페 일은 해당이 안 될 수 있어요.",
    todo: ["계약 기간이 1년 이상인지 확인", "감액 전에 전문가 확인"],
    ruleIds: ["minimumWage.probation"],
    basis: "최저임금법 제5조②, 시행령 제3조",
    expert: true
  },
  {
    id: "FAQ4",
    q: "1년 직전에 그만두면 퇴직금은요?",
    keywords: ["퇴직금", "1년", "직전", "364"],
    oneLine: "계속근로 1년 미만이면 퇴직금 대상이 아니에요. 서비스는 기간만 안내하고 퇴사 시기를 조언하지 않아요.",
    todo: ['직원 상세의 "1년 되는 날" 확인'],
    ruleIds: ["severance.basic"],
    basis: "퇴직급여법 제4조①",
    expert: false
  },
  {
    id: "FAQ5",
    q: "4대보험은 어떻게 처리하나요?",
    keywords: ["4대보험", "보험", "신고", "취득", "국민연금", "건강보험", "고용보험", "산재"],
    oneLine: "건강보험은 입사일부터 14일 이내, 국민연금·고용·산재는 다음 달 15일까지 취득 신고해요. 직접 하거나 대리인에게 맡길 수 있어요.",
    todo: ["보험 화면에서 처리 방식 선택", '신고 후 "신고함" 날짜 기록'],
    ruleIds: ["insurance.reportDeadline"],
    basis: "국민건강보험법 제8조②, 국민연금법 시행규칙 제6조①, 고용보험법 시행령 제7조①",
    expert: false
  },
  {
    id: "FAQ6",
    q: "유학생 아르바이트를 써도 되나요?",
    keywords: ["유학생", "D-2", "D-4", "외국인", "아르바이트", "비자"],
    oneLine: "시간제취업 허가가 있어야 해요. 허가 시간과 다른 사업장 시간을 합쳐 넘지 않게 관리하세요. 허가 시간은 허가서에 적힌 시간을 기준으로 해요.",
    todo: ["직원 등록에서 허가 여부·허가 시간 입력", "근무 일정의 허가시간 경고 확인"],
    ruleIds: [],
    basis: "출입국관리법 제20조 (전문가 확인 권장)",
    expert: true
  },
  {
    id: "FAQ7",
    q: "휴게시간은 얼마나 줘야 하나요?",
    keywords: ["휴게", "쉬는", "30분", "1시간", "휴식"],
    oneLine: "4시간 이상 일하면 30분, 8시간 이상이면 1시간 이상이에요. 2026.12.10부터 정확히 4시간 근무는 직원이 요청하면 생략할 수 있어요.",
    todo: ["근무 일정의 휴게 부족 경고 확인", "생략 요청은 근로조건에 기록"],
    ruleIds: ["break.minimum"],
    basis: "근로기준법 제54조①",
    expert: false
  },
  {
    id: "FAQ8",
    q: "임금명세서는 꼭 줘야 하나요?",
    keywords: ["명세서", "임금명세서", "교부"],
    oneLine: "모든 사업장, 모든 직원에게 임금 지급 때마다 줘야 해요. 전자문서로 줄 수 있어요.",
    todo: ["급여 확정 → 앱 교부 또는 출력"],
    ruleIds: ["wageStatement.electronic"],
    basis: "근로기준법 제48조②",
    expert: false
  },
  {
    id: "FAQ9",
    q: "직원을 내보내려면 어떻게 하나요?",
    keywords: ["해고", "내보내", "자르", "그만두게", "징계"],
    oneLine: "30일 전에 알리거나 30일분 통상임금을 줘야 해요(1~4명 포함). 5명 이상은 서면 통지가 필요하고 정당성 다툼이 생길 수 있어 전문가 확인을 권해요.",
    todo: ['퇴사 처리 마법사에서 "내보냄" 선택', "노무 전문가와 확인"],
    ruleIds: ["dismissal.notice"],
    basis: "근로기준법 제26조, 제27조",
    expert: true
  },
  {
    id: "FAQ10",
    q: "3.3% 떼고 프리랜서로 계약하면 되나요?",
    keywords: ["3.3", "프리랜서", "사업소득", "근로자 여부"],
    oneLine: "근로자인지는 계약 형식이 아니라 실제 일하는 방식으로 판단해요. 이 서비스는 등록한 직원을 근로자로 계산해요.",
    todo: ["판단이 필요하면 전문가 확인"],
    ruleIds: [],
    basis: "근로기준법 제2조 (판례)",
    expert: true
  },
  {
    id: "FAQ11",
    q: "직원이 출산휴가를 쓰겠다고 하면 어떻게 하나요?",
    keywords: ["출산", "출산휴가", "출산전후", "산전", "산후", "임신", "임산부"],
    oneLine: "출산 전후로 90일(미숙아 100일, 둘 이상 임신 120일)을 주고, 출산 후에 45일 이상이 되게 해요. 처음 60일은 유급인데, 고용보험 급여가 나오면 그만큼은 준 것으로 봐요. 1~4명 사업장도 적용돼요.",
    todo: ["출산예정일 기준으로 휴가 기간을 직원과 정하기", "직원의 고용보험 출산전후휴가 급여 신청에 확인서 내기"],
    ruleIds: ["leave.maternity"],
    basis: "근로기준법 제74조①④, 남녀고용평등법 제18조②",
    expert: false
  },
  {
    id: "FAQ12",
    q: "배우자 출산휴가는 며칠 줘야 하나요?",
    keywords: ["배우자", "남편", "아내 출산", "아빠", "배우자 출산"],
    oneLine: "20일을 유급으로 줘야 해요. 출산예정일 50일 전부터 출산 후 120일 안에 쓰고, 3번까지 나눠 쓸 수 있어요. 1~4명 사업장도 적용돼요.",
    todo: ["휴가 날짜를 근무 일정에 반영", "급여에서 휴가일을 유급으로 처리"],
    ruleIds: ["leave.spouseBirth"],
    basis: "남녀고용평등법 제18조의2",
    expert: false
  },
  {
    id: "FAQ13",
    q: "육아휴직을 신청하면 꼭 줘야 하나요?",
    keywords: ["육아휴직", "육아", "휴직", "자녀", "아이"],
    oneLine: "만 8세 이하(초등 2학년 이하) 자녀를 키우는 직원이 신청하면 1년까지 줘야 해요. 근속 6개월 미만이면 거절할 수 있어요. 휴직 중 급여는 고용보험에서 나오고, 휴직 중 해고는 안 돼요. 1~4명 사업장도 적용돼요.",
    todo: ["휴직 시작 전날까지 근속 6개월이 되는지 확인", "휴직 기간과 복귀 업무를 서로 정하기"],
    ruleIds: ["leave.parental"],
    basis: "남녀고용평등법 제19조, 시행령 제10조",
    expert: false
  },
  {
    id: "FAQ14",
    q: "근로계약서나 임금명세서를 안 주면 어떻게 되나요?",
    keywords: ["벌금", "과태료", "처벌", "안 주면", "안 쓰면", "계약서", "위반"],
    oneLine: "근로계약서(근로조건 명시·교부)를 안 하면 500만원 이하 벌금, 임금명세서를 안 주면 500만원 이하 과태료예요. 단시간·기간제 직원 근로조건을 서면으로 안 적어도 500만원 이하 과태료예요. 법이 정한 최고 한도예요.",
    todo: ["직원마다 근로계약서 작성·교부", "급여 확정 후 임금명세서 교부"],
    ruleIds: ["penalty.main"],
    basis: "근로기준법 제114조·제116조②, 기간제법 제24조②",
    expert: false
  },
  {
    id: "FAQ15",
    q: "월급이나 퇴직금을 늦게 주면 어떻게 되나요?",
    keywords: ["체불", "임금체불", "밀린", "늦게", "월급을 못", "월급 안", "퇴직금 안", "퇴직금을 안", "정산", "퇴직금 정산"],
    oneLine: "월급은 매달 정한 날에 전액을 줘야 하고, 퇴사하면 14일 안에 남은 임금·퇴직금을 모두 줘야 해요(서로 합의하면 미룰 수 있어요). 어기면 5년 이하 징역 또는 5천만원 이하 벌금이에요(2026년 10월 8일부터). 1~4명 사업장도 적용돼요.",
    todo: ["급여일을 근로계약서에 적고 그날 지급", "퇴사일로부터 14일 안에 남은 임금·퇴직금 지급"],
    ruleIds: ["penalty.wageArrears"],
    basis: "근로기준법 제36조·제43조·제107조, 퇴직급여법 제9조·제43조",
    expert: false
  },
  {
    id: "FAQ16",
    q: "채용 공고에 '여성 우대'·'20대'라고 써도 되나요?",
    keywords: ["채용", "공고", "구인", "모집", "알바 구함", "여성", "남성", "여자", "남자", "성별", "나이", "연령", "20대", "30대", "젊은", "용모", "외모", "키", "미혼"],
    oneLine: "안 돼요. 모집·채용할 때 성별을 가리거나 직무와 상관없는 외모·키·몸무게·미혼 조건을 걸면 500만원 이하 벌금, 합리적인 이유 없이 나이로 거르면 500만원 이하 벌금이에요. 1~4명 사업장도 같아요. 직무의 성격상 꼭 필요한 경우만 예외예요.",
    todo: ["공고에서 성별·나이·외모·결혼 조건 빼기", "하는 일·근무 요일과 시간·시급·근무 기간만 적기"],
    ruleIds: ["hiring.gender", "hiring.age"],
    basis: "남녀고용평등법 제7조·제37조④, 고령자고용법 제4조의4·제23조의3②",
    expert: false
  }
];
function searchFaq(query) {
  const q = query.replace(/\s+/g, " ").trim();
  if (!q) return [];
  const tokens = q.split(/[\s,.?!]+/).filter((t) => t.length >= 1);
  return FAQS.map((faq) => {
    let score = 0;
    for (const k of faq.keywords) if (q.includes(k)) score += 3;
    for (const t of tokens) if (t.length >= 2 && (faq.q.includes(t) || faq.oneLine.includes(t))) score += 1;
    return { faq, score };
  }).filter((x) => x.score >= 3).sort((a, b) => b.score - a.score).slice(0, 3);
}
function detectPII(text2) {
  const found = [];
  if (/\d{6}\s*-?\s*[1-8]\d{6}/.test(text2)) found.push("주민등록번호·외국인등록번호로 보이는 숫자");
  if (/01[016789]\s*-?\s*\d{3,4}\s*-?\s*\d{4}/.test(text2)) found.push("휴대폰 번호");
  if (/0\d{1,2}-\d{3,4}-\d{4}/.test(text2)) found.push("전화번호");
  return Array.from(new Set(found));
}
function buildMemo(state, question, faq, base) {
  const wp = state.workplace;
  const ind = wp ? { food: "음식점·카페", retail: "소매", service: "기타 서비스업" }[wp.industry] : "-";
  const lines = [
    `상담 전 정리 메모 · 작성 ${base} · 참고용`,
    "",
    `질문: ${question || "(입력 없음)"}`,
    `사업장 조건: ${ind} · 상시 ${wp?.scale ?? "-"}명 구간`
  ];
  if (faq) {
    lines.push(`관련 안내: ${faq.oneLine}`);
    lines.push(`관련 조문: ${faq.basis}`);
  } else lines.push("관련 조문: 자동으로 찾지 못함 — 전문가 확인 필요");
  lines.push("확인할 점:");
  lines.push("  1. 사실관계(날짜·근무 시간·지급 내역)");
  lines.push("  2. 사업장 규모별 적용 여부");
  lines.push('  3. 서비스 화면의 "확인 필요" 항목');
  lines.push("");
  lines.push("※ 직원 실명·연락처는 넣지 마세요.");
  return lines.join("\n");
}
var EMPTY_DIAG = { industry: null, staff: null, kinds: [], contract: null, weeklyHoliday: null, insurance: null, concern: null };
function diagnosisSteps(a) {
  const all = ["industry", "staff", "kinds", "contract", "weeklyHoliday", "insurance", "concern"];
  return a.staff === "0" ? all.filter((k) => k !== "contract" && k !== "weeklyHoliday" && k !== "insurance") : all;
}
function diagnose(a) {
  const items = [];
  if (a.staff === "0") {
    items.push({ level: "info", title: "채용 준비: 근로계약서는 근무 시작 전에 써서 줘야 해요", basis: "근로기준법 제17조", join: "→ 가입하면 채용 전 점검에서 시급·근무시간으로 인건비와 필요한 서류를 미리 계산해요" });
    items.push({ level: "info", title: "채용 준비: 최저임금(2026년 10,320원)과 주 15시간 이상이면 주휴수당", basis: "최저임금법 제6조 · 근로기준법 제55조", join: "→ 가입하면 조건을 넣는 즉시 최저임금·주휴를 확인해요" });
  }
  if (a.contract === "some" || a.contract === "none") items.push({ level: "risk", title: a.contract === "none" ? "근로계약서를 쓰지 않았어요" : "근로계약서를 일부 직원만 썼어요", basis: "근로기준법 제17조 (500만 원 이하 벌금)", join: "→ 가입하면 등록한 근무 조건으로 계약서를 채워 출력해요" });
  if (a.contract === "unknown") items.push({ level: "check", title: "근로계약서 작성 여부를 확인해 주세요", basis: "근로기준법 제17조", join: "→ 가입하면 직원별 서류 상태를 한 표로 봐요" });
  if (a.weeklyHoliday === "no") items.push({ level: "risk", title: "주 15시간 이상 직원에게 주휴수당을 주지 않고 있어요", basis: "근로기준법 제55조 · 제18조③", join: "→ 가입하면 근무 시간으로 주휴수당과 근거를 함께 계산해요" });
  if (a.weeklyHoliday === "unknown") items.push({ level: "check", title: "주휴수당 대상인지 확인이 필요해요", basis: "근로기준법 제18조③", join: "→ 가입하면 4주 평균 주 15시간 기준으로 자동 판단해요" });
  if (a.insurance === "notYet") items.push({ level: "risk", title: "4대보험을 아직 처리하지 않았어요", basis: "건강보험 14일 이내, 연금·고용·산재 다음 달 15일까지 신고", join: "→ 가입하면 직원별 신고 기한을 날짜로 알려줘요" });
  if (a.insurance === "unknown") items.push({ level: "check", title: "4대보험 처리 상태를 확인해 주세요", basis: "국민건강보험법 제8조② 등", join: "→ 가입하면 처리 방식(직접·맡김·이미 처리)을 직원별로 관리해요" });
  if (a.concern === "dismiss") items.push({ level: "risk", title: "퇴사·내보내기 고민 — 전문가 확인을 권해요", basis: "근로기준법 제26조(해고 예고), 제27조(5명 이상 서면 통지)", join: "→ 가입하면 퇴사 처리 마법사로 예고·통지 순서를 점검해요. 판단은 고용노동부 고객상담센터(☎ 1350)에 확인해 주세요" });
  if (a.kinds.includes("foreign") || a.concern === "foreign") items.push({ level: "check", title: "외국인·유학생 직원은 체류자격과 허가 시간 확인이 필요해요", basis: "출입국관리법 (전문가 확인 권장)", join: "→ 가입하면 체류기간 만료와 허가시간 초과를 미리 알려줘요" });
  if (a.kinds.includes("minor")) items.push({ level: "check", title: "18세 미만 직원은 친권자 동의서·가족관계증명서와 근로시간 한도가 있어요", basis: "근로기준법 제66조 · 제69조", join: "→ 가입하면 1일 7시간·주 35시간 초과와 야간·휴일 근무를 경고해요" });
  if (a.industry === "food") items.push({ level: "check", title: "음식점·카페는 보건증(매 1년)과 사장님 식품위생교육이 필요해요", basis: "식품위생법 제40조 · 제41조", join: "→ 가입하면 보건증 유효기간 30일 전부터 알려줘요" });
  if (a.staff === "5-9") items.push({ level: "check", title: "5명 이상 사업장은 연장·야간·휴일 가산, 연차, 법령 게시가 적용돼요", basis: "근로기준법 시행령 별표 1", join: "→ 가입하면 규모에 맞는 항목만 보여줘요" });
  if (a.staff === "10+") items.push({ level: "check", title: "10명 이상 사업장은 취업규칙 작성·신고가 필요해요", basis: "근로기준법 제93조", join: "→ 가입하면 규모별 서류를 자동으로 정리해요" });
  if (a.staff && a.staff !== "0") items.push({ level: "info", title: "임금명세서는 규모와 관계없이 매번 줘야 해요", basis: "근로기준법 제48조②", join: "→ 가입하면 급여 확정 후 앱으로 교부하고 수령 확인을 남겨요" });
  if (a.staff === "1-4") items.push({ level: "info", title: "1~4명 사업장은 연장·야간·휴일 가산이 적용되지 않아요 (일한 시간 임금은 지급)", basis: "근로기준법 시행령 별표 1", join: "→ 가입하면 가산이 0원인 이유를 근거와 함께 보여줘요" });
  if (a.kinds.includes("alba")) items.push({ level: "info", title: "아르바이트도 근로계약서·주휴수당·퇴직금 대상이 될 수 있어요", basis: "근로기준법 제17조 · 퇴직급여법 제4조", join: "→ 가입하면 단시간 근로계약서 양식으로 채워줘요" });
  const order = { risk: 0, check: 1, info: 2 };
  items.sort((x, y) => order[x.level] - order[y.level]);
  const showGuestConsult = items.some((i) => i.level === "risk") || a.concern === "dismiss";
  const topic = a.concern === "dismiss" ? "퇴사·내보내기" : a.concern === "allowance" ? "수당" : a.concern === "foreign" ? "외국인" : a.concern === "schedule" ? "일정·대타" : "기타";
  return { items, showGuestConsult, topic };
}
var SCHEMA_VERSION = 1;
function createEmptyState() {
  return {
    schemaVersion: SCHEMA_VERSION,
    workplace: null,
    employees: [],
    conditions: [],
    overrides: [],
    attendance: [],
    attendanceEdits: [],
    substitutions: [],
    leaveRequests: [],
    payrolls: [],
    payrollEdits: [],
    statements: [],
    insuranceReports: [],
    insuranceNotices: [],
    docRecords: [],
    docRequests: [],
    customForms: [],
    deadlineActions: [],
    riskAnswers: [],
    offboarding: [],
    consults: [],
    guestConsults: [],
    reviewComments: [],
    notifications: [],
    busyDays: [],
    settings: { baseDateOverride: null, kakaoBannerDismissed: false, employeeLang: {} },
    seq: 0
  };
}
var ts = (d, hm = "09:00") => (/* @__PURE__ */ new Date(`${d}T${hm}:00+09:00`)).toISOString();
var S = (start, end, breakMin) => ({ start, end, breakMin });
function emp(p) {
  return {
    ageBand: "18-59",
    birthDate: null,
    startedBefore65: null,
    employmentType: "regular",
    contractEnd: null,
    probationEnd: null,
    foodHandler: true,
    isForeign: false,
    foreign: null,
    school: null,
    insuranceMethod: "self",
    registeredAt: p.hireDate,
    onboarding: "new",
    resignDate: null,
    resignType: null,
    account: "none",
    invite: null,
    locationConsent: null,
    conditionAcks: [],
    bonusAnnual: 0,
    leaveAllowanceAnnual: 0,
    createdAt: ts(p.hireDate),
    ...p
  };
}
function cond(p) {
  return {
    schedule: [null, null, null, null, null, null, null],
    variable: false,
    variableWeeklyHours: null,
    weeklyHolidayDay: 6,
    job: "홀 서빙·음료 제조",
    mealAllowance: 0,
    breakWaiverRequested: false,
    reason: "최초 등록",
    createdAt: ts(p.effectiveFrom),
    ...p
  };
}
function createSeed(base) {
  const s = createEmptyState();
  const created = ts(addDays(base, -75));
  s.workplace = {
    name: "카페 샘터 (예시)",
    industry: "food",
    scale: "1-4",
    familyOnly: false,
    payDay: 10,
    payMonthBasis: "previous",
    gpsEnabled: true,
    address: "부산 남구 (예시 주소)",
    radiusM: 100,
    lateToleranceMin: 5,
    defaultInsuranceMethod: "self",
    hourlyLeaveAllowed: false,
    firmInsuranceShareConsent: true,
    createdAt: created
  };
  const aHire = addDays(base, -70);
  const A = emp({ id: "emp-a", alias: "직원 A", hireDate: aHire, registeredAt: addDays(aHire, -2), probationEnd: addDays(addMonths(aHire, 3), -1), insuranceMethod: "notYet", account: "joined", locationConsent: { at: ts(aHire, "10:00"), revokedAt: null } });
  const aSched = [S("10:00", "15:00", 30), S("10:00", "15:00", 30), null, S("10:00", "15:00", 30), S("10:00", "15:00", 30), null, null];
  const A1 = cond({ id: "cond-a1", employeeId: A.id, effectiveFrom: aHire, hourlyWage: 10320, schedule: aSched });
  const A2 = cond({ id: "cond-a2", employeeId: A.id, effectiveFrom: addDays(base, 12), hourlyWage: 10500, schedule: aSched, reason: "시급 인상 (예정)", createdAt: ts(addDays(base, -3)) });
  A.conditionAcks = [{ conditionId: A1.id, status: "confirmed", memo: "", at: ts(aHire, "18:00"), resolvedAt: null }];
  const bHire = addDays(base, -200);
  const B = emp({
    id: "emp-b",
    alias: "직원 B",
    hireDate: bHire,
    registeredAt: addDays(base, -30),
    onboarding: "existing-done",
    isForeign: true,
    school: "경성대 (예시)",
    foreign: { visa: "D-2", expiry: addDays(base, 4), permitted: true, permitHours: null, otherWorkplaceHours: 0, nationality: "", checkedAt: null },
    insuranceMethod: "delegated"
  });
  const B1 = cond({ id: "cond-b1", employeeId: B.id, effectiveFrom: bHire, hourlyWage: 10320, schedule: [null, S("18:00", "22:00", 30), S("18:00", "22:00", 30), null, S("18:00", "22:00", 30), S("12:00", "18:00", 30), null], job: "주방 보조·마감" });
  const cHire = addDays(base, -45);
  const C = emp({ id: "emp-c", alias: "직원 C", hireDate: cHire, registeredAt: addDays(base, -1), onboarding: "existing-pending", employmentType: "fixed", contractEnd: addDays(base, 25), school: "부경대 (예시)" });
  const C1 = cond({ id: "cond-c1", employeeId: C.id, effectiveFrom: cHire, hourlyWage: 10320, variable: true, variableWeeklyHours: 11, weeklyHolidayDay: 2, job: "주말 홀 서빙" });
  s.employees = [A, B, C];
  s.conditions = [A1, A2, B1, C1];
  const ovs = [];
  for (const d of listDates(cHire, addDays(base, 13))) {
    const wd = weekday(d);
    if (wd === 5 || wd === 6) ovs.push({ id: `ov-c-${d}`, employeeId: C.id, date: d, kind: "extra", start: wd === 5 ? "10:00" : "11:00", end: wd === 5 ? "16:00" : "17:00", breakMin: 30, memo: "주말 근무", substitutionId: null, createdAt: ts(addDays(d, -3)) });
  }
  s.overrides = ovs;
  let seq = 0;
  const recent = listDates(addDays(base, -16), addDays(base, -1)).filter((d) => [0, 1, 3, 4].includes(weekday(d)));
  recent.forEach((d, i) => {
    seq++;
    const last = i === recent.length - 1;
    const editTarget = i === recent.length - 3;
    const clockIn = editTarget ? "10:12" : i % 3 === 0 ? "09:58" : "10:01";
    const clockOut = last ? "15:40" : "15:02";
    s.attendance.push({
      id: `att-${d}`,
      recordNo: `R-${d.replace(/-/g, "")}-${String(seq).padStart(4, "0")}`,
      employeeId: A.id,
      date: d,
      original: { clockIn, clockOut },
      source: "qr",
      gps: "inside",
      status: last ? "pending" : "confirmed",
      approval: null,
      reason: last ? "예정보다 늦게 퇴근" : editTarget ? "지각(일하지 않은 시간만 빼고 계산)" : "",
      createdAt: ts(d, clockIn),
      confirmedAt: last ? null : ts(d, "20:00")
    });
    if (editTarget) {
      s.attendanceEdits.push({ id: `edit-${d}`, recordId: `att-${d}`, before: { clockIn, clockOut }, after: { clockIn: "10:00", clockOut }, reason: "출근 버튼을 늦게 누름 — 사장님이 10시 출근 확인", by: "owner", at: ts(d, "21:00"), employeeResponse: null });
    }
  });
  s.seq = seq;
  s.docRecords.push(
    { id: "doc-w3", key: "W3", itemId: "W3", employeeId: null, status: "done", doneAt: addDays(base, -100), naReason: "", expiry: null, examDate: null, location: "카운터 옆 게시판", bulk: false, updatedAt: created },
    { id: "doc-w5", key: "W5", itemId: "W5", employeeId: null, status: "done", doneAt: addDays(base, -200), naReason: "", expiry: null, examDate: null, location: "수료증 — 사무 파일", bulk: false, updatedAt: created },
    { id: "doc-e1-b", key: `E1:${B.id}:${B1.id}`, itemId: "E1", employeeId: B.id, status: "stored", doneAt: bHire, naReason: "", expiry: null, examDate: null, location: "카운터 서랍 파란 파일", bulk: true, updatedAt: created },
    { id: "doc-e3-b", key: `E3:${B.id}`, itemId: "E3", employeeId: B.id, status: "done", doneAt: bHire, naReason: "", expiry: null, examDate: null, location: "카운터 서랍 파란 파일", bulk: true, updatedAt: created },
    { id: "doc-e5-b", key: `E5:${B.id}`, itemId: "E5", employeeId: B.id, status: "done", doneAt: addDays(base, -340), naReason: "", expiry: addDays(base, 25), examDate: addDays(base, -340), location: "카운터 서랍 파란 파일", bulk: true, updatedAt: created },
    { id: "doc-e3-a", key: `E3:${A.id}`, itemId: "E3", employeeId: A.id, status: "done", doneAt: aHire, naReason: "", expiry: null, examDate: null, location: "카운터 서랍 파란 파일", bulk: false, updatedAt: created },
    { id: "doc-e5-a", key: `E5:${A.id}`, itemId: "E5", employeeId: A.id, status: "done", doneAt: addDays(aHire, -5), naReason: "", expiry: addDays(addMonths(addDays(aHire, -5), 12), 0), examDate: addDays(aHire, -5), location: "카운터 서랍 파란 파일", bulk: false, updatedAt: created }
  );
  s.docRequests.push({ id: "req-1", employeeId: B.id, itemId: "E5", customName: "보건증 (재검진)", status: "requested", requestedAt: addDays(base, -1), dueDate: addDays(base, 6), receivedAt: null, fixReason: "", expiry: null, location: "", history: [{ status: "requested", at: addDays(base, -1), memo: "문구 복사 후 사장님이 직접 전송" }] });
  s.insuranceReports.push({ employeeId: B.id, phase: "acquisition", status: "handedOver", date: addDays(base, -28), by: "owner" });
  const ans = (questionId, answer) => ({ questionId, answer, answeredAt: addDays(base, -20), scaleAtAnswer: "1-4" });
  s.riskAnswers = [ans("R1", "yes"), ans("R2", "yes"), ans("R4", "no"), ans("R5", "yes"), ans("R6", "yes"), ans("R8", "unknown")];
  s.busyDays = [{ id: "busy-1", date: addDays(base, 8), memo: "지역 축제 (예시 — 사장님 입력)" }];
  s.guestConsults = [
    { id: "guest-1", nickname: "분식집 사장님", phoneMasked: "010-****-1234", phoneKey: "", contactTime: "평일 오후 2~5시", topic: "퇴사·내보내기", summary: "1~4명 · 음식점 · 위험 2건 (계약서 일부만, 퇴사·내보내기 고민)", consents: { collect: ts(addDays(base, -2), "14:00"), provide: ts(addDays(base, -2), "14:00") }, createdAt: ts(addDays(base, -2), "14:01"), mode: "demo" }
  ];
  s.notifications = [
    { id: "n-1", to: "owner", kind: "employeeJoined", text: "직원 A 가입·근로조건 확인 완료", link: `/owner/employees/${A.id}`, createdAt: ts(aHire, "18:00"), readAt: ts(aHire, "19:00"), channels: { inApp: "delivered", kakao: "not-connected" } }
  ];
  const thisYM = base.slice(0, 7);
  for (const off of [-1, -2, -3]) {
    const ym2 = addMonths(`${thisYM}-01`, off).slice(0, 7);
    const per = payrollPeriodFor(s.workplace, ym2);
    if (per.payDate <= base) {
      const lines = draftLines(s, ym2);
      const id = ym2;
      s.payrolls.push({ id, month: ym2, status: "confirmed", scaleConfirmed: "1-4", manual: [], confirmedAt: ts(addDays(per.payDate, -2), "20:00"), confirmedLines: lines, confirmedWithPending: [], revision: 1 });
      for (const l of lines) {
        const e = s.employees.find((x) => x.id === l.employeeId);
        s.statements.push({ id: `st-${ym2}-${e.id}`, payrollId: id, employeeId: e.id, revision: 1, method: e.account === "joined" ? "app" : "print", deliveredAt: ts(addDays(per.payDate, -2), "20:05"), viewedAt: e.account === "joined" ? ts(addDays(per.payDate, -1), "08:30") : null, disputed: null });
      }
      break;
    }
  }
  return s;
}

// supabase/functions/_shared/engine.ts
var engine = domain_exports;

// supabase/functions/_shared/mapping.ts
var WORKPLACE_TABLES = [
  "busy_days",
  "employees",
  "employee_foreign_info",
  "work_conditions",
  "condition_acks",
  "invites",
  "shift_overrides",
  "attendance_records",
  "attendance_edits",
  "substitutions",
  "leave_requests",
  "payroll_months",
  "payroll_manual",
  "payroll_lines",
  "payroll_edits",
  "statement_deliveries",
  "insurance_reports",
  "insurance_notices",
  "doc_records",
  "doc_requests",
  "custom_forms",
  "deadline_actions",
  "risk_answers",
  "offboarding_progress",
  "consult_requests",
  "notifications"
];
var num = (v) => v === null || v === void 0 ? null : Number(v);
var asSchedule = (v) => Array.isArray(v) ? v : [null, null, null, null, null, null, null];
function latestLines(lines, payrollId) {
  const byEmp = /* @__PURE__ */ new Map();
  for (const l of lines.filter((x) => x.payroll_id === payrollId)) {
    const prev = byEmp.get(l.employee_id);
    if (!prev || l.revision > prev.revision) byEmp.set(l.employee_id, l);
  }
  return [...byEmp.values()].map((l) => l.line);
}
function areaOf(w) {
  if (!w.area_sido) return null;
  return { sido: w.area_sido, sidoName: w.area_sido_name, sigungu: w.area_sigungu, sigunguName: w.area_sigungu ? w.area_sigungu_name : null };
}
function areaColumns(a) {
  return {
    area_sido: a?.sido ?? null,
    area_sido_name: a?.sidoName ?? "",
    area_sigungu: a ? a.sigungu : null,
    area_sigungu_name: a?.sigungu ? a.sigunguName ?? "" : ""
  };
}
function rowsToState(r) {
  const w = r.workplace;
  const monthOfPayroll = new Map(r.payroll_months.map((p) => [p.id, p.month]));
  const employees = r.employees.map((e) => {
    const f = r.employee_foreign_info.find((x) => x.employee_id === e.id);
    const inv = r.invites.filter((i) => i.employee_id === e.id && !i.used_at).sort((a, b) => a.created_at < b.created_at ? 1 : -1)[0];
    return {
      id: e.id,
      alias: e.alias,
      ageBand: e.age_band,
      birthDate: e.birth_date,
      startedBefore65: e.started_before_65,
      hireDate: e.hire_date,
      employmentType: e.employment_type,
      contractEnd: e.contract_end,
      probationEnd: e.probation_end,
      foodHandler: e.food_handler,
      isForeign: e.is_foreign,
      foreign: f ? { visa: f.visa, expiry: f.expiry, permitted: f.permitted, permitHours: num(f.permit_hours), otherWorkplaceHours: num(f.other_workplace_hours) ?? 0, nationality: f.nationality, checkedAt: f.checked_at } : null,
      school: e.school,
      insuranceMethod: e.insurance_method,
      registeredAt: e.registered_at,
      onboarding: e.onboarding,
      resignDate: e.resign_date,
      resignType: e.resign_type,
      account: e.account_status,
      // 토큰 원문은 저장하지 않으므로 상태만 전달
      invite: inv ? { token: "", expiresAt: inv.expires_at, used: false } : null,
      locationConsent: e.location_consent_at ? { at: e.location_consent_at, revokedAt: e.location_consent_revoked_at } : null,
      conditionAcks: r.condition_acks.filter((a) => a.employee_id === e.id).map((a) => ({ conditionId: a.condition_id, status: a.status, memo: a.memo, at: a.at, resolvedAt: a.resolved_at })),
      bonusAnnual: e.bonus_annual,
      leaveAllowanceAnnual: e.leave_allowance_annual,
      createdAt: e.created_at
    };
  });
  const conditions = r.work_conditions.map((c) => ({
    id: c.id,
    employeeId: c.employee_id,
    effectiveFrom: c.effective_from,
    hourlyWage: c.hourly_wage,
    schedule: asSchedule(c.schedule),
    variable: c.variable,
    variableWeeklyHours: num(c.variable_weekly_hours),
    weeklyHolidayDay: c.weekly_holiday_day,
    job: c.job,
    mealAllowance: c.meal_allowance,
    breakWaiverRequested: c.break_waiver_requested,
    reason: c.reason,
    createdAt: c.created_at
  }));
  const payrolls = r.payroll_months.map((p) => ({
    id: p.month,
    // 계산 엔진은 급여월 문자열을 id로 쓴다
    month: p.month,
    status: p.status,
    scaleConfirmed: p.scale_confirmed,
    manual: r.payroll_manual.filter((m) => m.payroll_id === p.id).map((m) => ({ employeeId: m.employee_id, incomeTax: m.income_tax, localTax: m.local_tax, adjustments: m.adjustments ?? [] })),
    confirmedAt: p.confirmed_at,
    confirmedLines: p.status === "confirmed" ? latestLines(r.payroll_lines, p.id) : null,
    confirmedWithPending: p.confirmed_with_pending ?? [],
    revision: p.revision
  }));
  const latestDelivery = /* @__PURE__ */ new Map();
  for (const s of r.statement_deliveries) {
    const k = `${s.payroll_id}:${s.employee_id}`;
    const prev = latestDelivery.get(k);
    if (!prev || s.revision > prev.revision) latestDelivery.set(k, s);
  }
  return {
    schemaVersion: 1,
    workplace: {
      name: w.name,
      industry: w.industry,
      scale: w.scale,
      familyOnly: w.family_only,
      payDay: w.pay_day,
      payMonthBasis: w.pay_month_basis,
      gpsEnabled: w.gps_enabled,
      address: w.address,
      radiusM: w.radius_m,
      lateToleranceMin: w.late_tolerance_min,
      defaultInsuranceMethod: w.default_insurance_method,
      hourlyLeaveAllowed: w.hourly_leave_allowed,
      firmInsuranceShareConsent: w.firm_insurance_share_consent,
      createdAt: w.created_at,
      area: areaOf(w)
    },
    employees,
    conditions,
    overrides: r.shift_overrides.map((o) => ({
      id: o.id,
      employeeId: o.employee_id,
      date: o.date,
      kind: o.kind,
      start: o.start_time,
      end: o.end_time,
      breakMin: o.break_min,
      memo: o.memo,
      substitutionId: o.substitution_id,
      createdAt: o.created_at
    })),
    attendance: r.attendance_records.map((a) => ({
      id: a.id,
      recordNo: a.record_no,
      employeeId: a.employee_id,
      date: a.date,
      original: { clockIn: a.original_clock_in, clockOut: a.original_clock_out },
      source: a.source === "gps" ? "gps-demo" : a.source,
      gps: a.gps,
      status: a.status,
      approval: a.approval,
      reason: a.reason,
      createdAt: a.created_at,
      confirmedAt: a.confirmed_at
    })),
    attendanceEdits: r.attendance_edits.map((x) => ({
      id: x.id,
      recordId: x.record_id,
      before: { clockIn: x.before_in, clockOut: x.before_out },
      after: { clockIn: x.after_in, clockOut: x.after_out },
      reason: x.reason,
      by: "owner",
      at: x.at,
      employeeResponse: x.employee_response_status ? { status: x.employee_response_status, memo: x.employee_response_memo, at: x.employee_response_at ?? x.at } : null
    })),
    substitutions: r.substitutions.map((s) => ({
      id: s.id,
      date: s.date,
      fromEmployeeId: s.from_employee_id,
      toEmployeeId: s.to_employee_id,
      mode: s.mode,
      status: s.status,
      memo: s.memo,
      createdAt: s.created_at,
      decidedAt: s.decided_at
    })),
    leaveRequests: r.leave_requests.map((l) => ({
      id: l.id,
      employeeId: l.employee_id,
      date: l.date,
      hours: num(l.hours),
      status: l.status,
      adjustReason: l.adjust_reason,
      requestedAt: l.requested_at,
      decidedAt: l.decided_at,
      by: l.requested_by
    })),
    payrolls,
    payrollEdits: r.payroll_edits.map((x) => ({
      id: x.id,
      payrollId: monthOfPayroll.get(x.payroll_id) ?? x.payroll_id,
      employeeId: x.employee_id,
      field: x.field,
      before: x.before_value,
      after: x.after_value,
      reason: x.reason,
      at: x.at
    })),
    statements: [...latestDelivery.values()].map((s) => ({
      id: s.id,
      payrollId: monthOfPayroll.get(s.payroll_id) ?? s.payroll_id,
      employeeId: s.employee_id,
      revision: s.revision,
      method: s.method,
      deliveredAt: s.delivered_at,
      viewedAt: s.viewed_at,
      disputed: s.disputed_memo ? { memo: s.disputed_memo, at: s.disputed_at ?? s.delivered_at } : null
    })),
    insuranceReports: r.insurance_reports.map((x) => ({
      employeeId: x.employee_id,
      phase: x.phase,
      status: x.status,
      date: x.date,
      by: x.by_role
    })),
    insuranceNotices: r.insurance_notices.map((n) => ({
      id: n.id,
      employeeId: n.employee_id,
      fromMonth: n.from_month,
      amounts: n.amounts,
      enteredAt: n.entered_at
    })),
    docRecords: r.doc_records.map((d) => ({
      id: d.id,
      key: d.key,
      itemId: d.item_id,
      employeeId: d.employee_id,
      status: d.status,
      doneAt: d.done_at,
      naReason: d.na_reason,
      expiry: d.expiry,
      examDate: d.exam_date,
      location: d.location,
      bulk: d.bulk,
      updatedAt: d.updated_at
    })),
    docRequests: r.doc_requests.map((d) => ({
      id: d.id,
      employeeId: d.employee_id,
      itemId: d.item_id,
      customName: d.custom_name,
      status: d.status,
      requestedAt: d.requested_at,
      dueDate: d.due_date,
      receivedAt: d.received_at,
      fixReason: d.fix_reason,
      expiry: d.expiry,
      location: d.location,
      history: d.history ?? []
    })),
    customForms: r.custom_forms.map((c) => ({ id: c.id, name: c.name, url: c.url })),
    deadlineActions: r.deadline_actions.map((a) => ({ key: a.key, action: a.action, at: a.at, date: a.date, note: a.note })),
    riskAnswers: r.risk_answers.map((a) => ({ questionId: a.question_id, answer: a.answer, answeredAt: a.answered_at, scaleAtAnswer: a.scale_at_answer })),
    offboarding: r.offboarding_progress.map((o) => ({ employeeId: o.employee_id, steps: o.steps ?? {}, startedAt: o.started_at, completedAt: o.completed_at })),
    consults: r.consult_requests.map((c) => ({
      id: c.id,
      topic: c.topic,
      question: c.question,
      memo: c.memo,
      shareItems: c.share_items,
      employeeIds: c.employee_ids,
      snapshot: c.snapshot,
      consentAt: c.consent_at,
      revokedAt: c.revoked_at,
      // DB의 'delivered'(실제 저장)를 프론트엔드 타입의 'demo-delivered' 자리에 맞춘다
      status: c.status === "delivered" ? "demo-delivered" : c.status,
      createdAt: c.created_at
    })),
    guestConsults: [],
    reviewComments: [],
    notifications: r.notifications.map((n) => ({
      id: n.id,
      to: n.recipient === "owner" ? "owner" : n.employee_id,
      kind: n.kind,
      text: n.text,
      link: n.link,
      createdAt: n.created_at,
      readAt: n.read_at,
      channels: { inApp: "delivered", kakao: n.kakao_status === "not-sent" ? "not-sent" : "not-connected" }
    })),
    busyDays: r.busy_days.map((b) => ({ id: b.id, date: b.date, memo: b.memo })),
    settings: {
      baseDateOverride: w.base_date_override,
      kakaoBannerDismissed: w.kakao_banner_dismissed,
      employeeLang: Object.fromEntries(r.employees.map((e) => [e.id, e.lang]))
    },
    seq: w.seq
  };
}
function remapKey(key2, ids) {
  return key2.split(":").map((part) => ids.get(part) ?? part).join(":");
}
function stateToInsertPlan(s, ownerId, newId) {
  if (!s.workplace) throw new Error("사업장 정보가 없어요");
  const ids = /* @__PURE__ */ new Map();
  const id = (old) => {
    if (!ids.has(old)) ids.set(old, newId());
    return ids.get(old);
  };
  const wpId = newId();
  const wp = s.workplace;
  const plan = {
    workplace: {
      id: wpId,
      owner_id: ownerId,
      name: wp.name,
      industry: wp.industry,
      scale: wp.scale,
      family_only: wp.familyOnly,
      pay_day: wp.payDay,
      pay_month_basis: wp.payMonthBasis,
      gps_enabled: wp.gpsEnabled,
      address: wp.gpsEnabled ? wp.address : "",
      radius_m: wp.radiusM,
      late_tolerance_min: wp.lateToleranceMin,
      default_insurance_method: wp.defaultInsuranceMethod,
      hourly_leave_allowed: wp.hourlyLeaveAllowed,
      firm_insurance_share_consent: wp.firmInsuranceShareConsent,
      ...areaColumns(wp.area ?? null),
      base_date_override: s.settings.baseDateOverride,
      kakao_banner_dismissed: s.settings.kakaoBannerDismissed,
      seq: s.seq
    },
    rows: {}
  };
  s.employees.forEach((e) => id(e.id));
  s.conditions.forEach((c) => id(c.id));
  s.substitutions.forEach((x) => id(x.id));
  s.attendance.forEach((a) => id(a.id));
  plan.rows.employees = s.employees.map((e) => ({
    id: id(e.id),
    workplace_id: wpId,
    alias: e.alias,
    age_band: e.ageBand,
    birth_date: e.birthDate,
    started_before_65: e.startedBefore65,
    hire_date: e.hireDate,
    employment_type: e.employmentType,
    contract_end: e.contractEnd,
    probation_end: e.probationEnd,
    food_handler: e.foodHandler,
    is_foreign: e.isForeign,
    school: e.school,
    insurance_method: e.insuranceMethod,
    registered_at: e.registeredAt,
    onboarding: e.onboarding,
    resign_date: e.resignDate,
    resign_type: e.resignType,
    // 시드의 "가입함"은 실제 계정이 없으므로 'none'으로 넣는다 (초대 링크로 연결)
    account_status: e.account === "blocked" ? "blocked" : "none",
    bonus_annual: e.bonusAnnual,
    leave_allowance_annual: e.leaveAllowanceAnnual,
    lang: s.settings.employeeLang[e.id] ?? "ko"
  }));
  plan.rows.employee_foreign_info = s.employees.filter((e) => e.isForeign && e.foreign).map((e) => ({
    employee_id: id(e.id),
    workplace_id: wpId,
    visa: e.foreign.visa,
    expiry: e.foreign.expiry,
    permitted: e.foreign.permitted,
    permit_hours: e.foreign.permitHours,
    other_workplace_hours: e.foreign.otherWorkplaceHours,
    nationality: e.foreign.nationality,
    checked_at: e.foreign.checkedAt
  }));
  plan.rows.work_conditions = s.conditions.map((c) => ({
    id: id(c.id),
    workplace_id: wpId,
    employee_id: id(c.employeeId),
    effective_from: c.effectiveFrom,
    hourly_wage: c.hourlyWage,
    schedule: c.schedule,
    variable: c.variable,
    variable_weekly_hours: c.variableWeeklyHours,
    weekly_holiday_day: c.weeklyHolidayDay,
    job: c.job,
    meal_allowance: c.mealAllowance,
    break_waiver_requested: c.breakWaiverRequested,
    reason: c.reason,
    created_at: c.createdAt
  }));
  plan.rows.condition_acks = s.employees.flatMap(
    (e) => e.conditionAcks.map((a) => ({ workplace_id: wpId, employee_id: id(e.id), condition_id: id(a.conditionId), status: a.status, memo: a.memo, at: a.at, resolved_at: a.resolvedAt }))
  );
  plan.rows.substitutions = s.substitutions.map((x) => ({
    id: id(x.id),
    workplace_id: wpId,
    date: x.date,
    from_employee_id: id(x.fromEmployeeId),
    to_employee_id: x.toEmployeeId ? id(x.toEmployeeId) : null,
    mode: x.mode,
    status: x.status,
    memo: x.memo,
    created_at: x.createdAt,
    decided_at: x.decidedAt
  }));
  plan.rows.shift_overrides = s.overrides.map((o) => ({
    workplace_id: wpId,
    employee_id: id(o.employeeId),
    date: o.date,
    kind: o.kind,
    start_time: o.start,
    end_time: o.end,
    break_min: o.breakMin,
    memo: o.memo,
    substitution_id: o.substitutionId ? id(o.substitutionId) : null,
    created_at: o.createdAt
  }));
  plan.rows.attendance_records = s.attendance.map((a) => ({
    id: id(a.id),
    workplace_id: wpId,
    employee_id: id(a.employeeId),
    record_no: a.recordNo,
    date: a.date,
    original_clock_in: a.original.clockIn,
    original_clock_out: a.original.clockOut,
    source: a.source,
    gps: a.gps,
    status: a.status,
    approval: a.approval,
    reason: a.reason,
    created_at: a.createdAt,
    confirmed_at: a.confirmedAt
  }));
  plan.rows.attendance_edits = s.attendanceEdits.map((x) => ({
    workplace_id: wpId,
    record_id: id(x.recordId),
    before_in: x.before.clockIn,
    before_out: x.before.clockOut,
    after_in: x.after.clockIn,
    after_out: x.after.clockOut,
    reason: x.reason,
    by_user: ownerId,
    at: x.at,
    employee_response_status: x.employeeResponse?.status ?? null,
    employee_response_memo: x.employeeResponse?.memo ?? "",
    employee_response_at: x.employeeResponse?.at ?? null
  }));
  plan.rows.leave_requests = s.leaveRequests.map((l) => ({
    workplace_id: wpId,
    employee_id: id(l.employeeId),
    date: l.date,
    hours: l.hours,
    status: l.status,
    adjust_reason: l.adjustReason,
    requested_at: l.requestedAt,
    decided_at: l.decidedAt,
    requested_by: l.by
  }));
  const payrollIds = /* @__PURE__ */ new Map();
  plan.rows.payroll_months = s.payrolls.map((p) => {
    const pid = newId();
    payrollIds.set(p.id, pid);
    return {
      id: pid,
      workplace_id: wpId,
      month: p.month,
      status: p.status,
      scale_confirmed: p.scaleConfirmed,
      confirmed_at: p.confirmedAt,
      confirmed_with_pending: p.confirmedWithPending,
      revision: p.revision
    };
  });
  plan.rows.payroll_manual = s.payrolls.flatMap(
    (p) => p.manual.map((m) => ({ payroll_id: payrollIds.get(p.id), workplace_id: wpId, employee_id: id(m.employeeId), income_tax: m.incomeTax, local_tax: m.localTax, adjustments: m.adjustments }))
  );
  plan.rows.payroll_lines = s.payrolls.flatMap(
    (p) => (p.confirmedLines ?? []).map((l) => {
      const line = { ...l, employeeId: id(l.employeeId) };
      return {
        payroll_id: payrollIds.get(p.id),
        workplace_id: wpId,
        employee_id: line.employeeId,
        revision: Math.max(1, p.revision),
        line,
        gross: line.gross,
        deduction_total: line.deductionTotal,
        net: line.net,
        net_complete: line.netComplete
      };
    })
  );
  plan.rows.payroll_edits = s.payrollEdits.map((x) => ({
    payroll_id: payrollIds.get(x.payrollId),
    workplace_id: wpId,
    employee_id: id(x.employeeId),
    field: x.field,
    before_value: x.before,
    after_value: x.after,
    reason: x.reason,
    at: x.at
  }));
  plan.rows.statement_deliveries = s.statements.filter((x) => payrollIds.has(x.payrollId)).map((x) => ({
    payroll_id: payrollIds.get(x.payrollId),
    workplace_id: wpId,
    employee_id: id(x.employeeId),
    revision: x.revision,
    method: x.method,
    delivered_at: x.deliveredAt,
    viewed_at: x.viewedAt,
    disputed_memo: x.disputed?.memo ?? null,
    disputed_at: x.disputed?.at ?? null
  }));
  plan.rows.insurance_reports = s.insuranceReports.map((x) => ({ workplace_id: wpId, employee_id: id(x.employeeId), phase: x.phase, status: x.status, date: x.date, by_role: x.by }));
  plan.rows.insurance_notices = s.insuranceNotices.map((n) => ({ workplace_id: wpId, employee_id: id(n.employeeId), from_month: n.fromMonth, amounts: n.amounts, entered_at: n.enteredAt }));
  plan.rows.doc_records = s.docRecords.map((d) => ({
    workplace_id: wpId,
    key: remapKey(d.key, ids),
    item_id: d.itemId,
    employee_id: d.employeeId ? id(d.employeeId) : null,
    status: d.status,
    done_at: d.doneAt,
    na_reason: d.naReason,
    expiry: d.expiry,
    exam_date: d.examDate,
    location: d.location,
    bulk: d.bulk
  }));
  plan.rows.doc_requests = s.docRequests.map((d) => ({
    workplace_id: wpId,
    employee_id: id(d.employeeId),
    item_id: d.itemId,
    custom_name: d.customName,
    status: d.status,
    requested_at: d.requestedAt,
    due_date: d.dueDate,
    received_at: d.receivedAt,
    fix_reason: d.fixReason,
    expiry: d.expiry,
    location: d.location,
    history: d.history
  }));
  plan.rows.custom_forms = s.customForms.map((c) => ({ workplace_id: wpId, name: c.name, url: c.url }));
  plan.rows.deadline_actions = s.deadlineActions.map((a) => ({ workplace_id: wpId, key: remapKey(a.key, ids), action: a.action, at: a.at, date: a.date, note: a.note }));
  plan.rows.risk_answers = s.riskAnswers.map((a) => ({ workplace_id: wpId, question_id: a.questionId, answer: a.answer, answered_at: a.answeredAt, scale_at_answer: a.scaleAtAnswer }));
  plan.rows.offboarding_progress = s.offboarding.map((o) => ({ employee_id: id(o.employeeId), workplace_id: wpId, steps: o.steps, started_at: o.startedAt, completed_at: o.completedAt }));
  plan.rows.busy_days = s.busyDays.map((b) => ({ workplace_id: wpId, date: b.date, memo: b.memo }));
  plan.rows.notifications = s.notifications.filter((n) => n.to === "owner").map((n) => ({ workplace_id: wpId, recipient: "owner", employee_id: null, kind: n.kind, text: n.text, link: n.link.replace(/emp-[a-z]/g, (m) => ids.get(m) ?? m), created_at: n.createdAt, read_at: n.readAt }));
  return plan;
}
var INSERT_ORDER = [
  "employees",
  "employee_foreign_info",
  "work_conditions",
  "condition_acks",
  "substitutions",
  "shift_overrides",
  "attendance_records",
  "attendance_edits",
  "leave_requests",
  "payroll_months",
  "payroll_manual",
  "payroll_lines",
  "payroll_edits",
  "statement_deliveries",
  "insurance_reports",
  "insurance_notices",
  "doc_records",
  "doc_requests",
  "custom_forms",
  "deadline_actions",
  "risk_answers",
  "offboarding_progress",
  "busy_days",
  "notifications"
];

// supabase/functions/_shared/http.ts
var ALLOWED_ORIGINS = /* @__PURE__ */ new Set([
  // 사람샘각 공개 사이트 (2026-11-10~, GitHub Pages + 자체 도메인)
  "https://saram.dreamhelixion.com",
  // 예전 사람샘각 주소(새 주소로 넘어감)와 이 저장소의 체험 사이트
  "https://ai-labor-management.github.io",
  // 사람샘각 공개 사이트 (AI-Labor-Management/saram-saemgak, OpenAI Sites)
  "https://ai-labor-service-draft-sj.gold89765.chatgpt.site",
  "http://localhost:5173",
  "http://localhost:4173"
]);
function corsHeaders(req) {
  const origin = req.headers.get("origin") ?? "";
  const extra = (Deno.env.get("ALLOWED_ORIGINS") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  const allowed = ALLOWED_ORIGINS.has(origin) || extra.includes(origin);
  return {
    ...allowed ? { "Access-Control-Allow-Origin": origin, Vary: "Origin" } : {},
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-cron-secret",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS"
  };
}
var HttpError = class extends Error {
  constructor(status3, message, detail) {
    super(message);
    this.status = status3;
    this.detail = detail;
  }
  status;
  detail;
};
var bad = (msg, detail) => new HttpError(400, msg, detail);
var forbidden = (msg = "권한이 없어요") => new HttpError(403, msg);
var notFound = (msg = "찾을 수 없어요") => new HttpError(404, msg);
var conflict = (msg) => new HttpError(409, msg);
function json(req, body, status3 = 200, headers = {}) {
  return new Response(JSON.stringify(body), {
    status: status3,
    headers: { "Content-Type": "application/json; charset=utf-8", ...corsHeaders(req), ...headers }
  });
}
function text(req, body, contentType, headers = {}) {
  return new Response(body, { status: 200, headers: { "Content-Type": contentType, ...corsHeaders(req), ...headers } });
}
async function readJson(req) {
  if (req.method === "GET") return {};
  try {
    const t = await req.text();
    return t ? JSON.parse(t) : {};
  } catch {
    throw bad("요청 본문이 올바른 JSON이 아니에요");
  }
}
function subPath(req, fnName) {
  const p = new URL(req.url).pathname;
  const i = p.indexOf(`/${fnName}`);
  return (i >= 0 ? p.slice(i + fnName.length + 1) : p).replace(/^\/+|\/+$/g, "");
}
function handleError(req, e) {
  if (e instanceof HttpError) return json(req, { error: e.message, detail: e.detail ?? null }, e.status);
  const pg = e;
  if (pg && typeof pg.message === "string" && pg.code) {
    const status3 = pg.code === "42501" ? 403 : pg.code === "23505" ? 409 : 400;
    return json(req, { error: pg.message, code: pg.code }, status3);
  }
  console.error("unhandled", e);
  return json(req, { error: "서버 오류가 났어요. 잠시 후 다시 시도하세요" }, 500);
}
function str(v, name, max = 200, required = true) {
  if (v === void 0 || v === null || v === "") {
    if (required) throw bad(`${name}을(를) 입력하세요`);
    return "";
  }
  if (typeof v !== "string") throw bad(`${name} 형식이 올바르지 않아요`);
  const s = v.trim();
  if (required && !s) throw bad(`${name}을(를) 입력하세요`);
  if (s.length > max) throw bad(`${name}은(는) ${max}자 이내로 적어 주세요`);
  return s;
}
function oneOf(v, name, options) {
  if (typeof v !== "string" || !options.includes(v)) throw bad(`${name} 값이 올바르지 않아요 (${options.join(" / ")})`);
  return v;
}
function uuid(v, name) {
  if (typeof v !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v)) throw bad(`${name} 값이 올바르지 않아요`);
  return v;
}
function int(v, name, min = -1e12, max = 1e12) {
  const n = typeof v === "string" && v.trim() !== "" ? Number(v) : v;
  if (typeof n !== "number" || !Number.isFinite(n) || Math.round(n) !== n || n < min || n > max) throw bad(`${name}은(는) ${min}~${max} 사이 정수여야 해요`);
  return n;
}

// supabase/functions/_shared/db.ts
var createClient = null;
function setCreateClient(fn) {
  createClient = fn;
}
function cc() {
  if (!createClient) throw new Error("createClient가 설정되지 않았어요 (index.ts에서 setCreateClient 호출)");
  return createClient;
}
function serviceKey() {
  const legacy = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (legacy) return legacy;
  const keys2 = Deno.env.get("SUPABASE_SECRET_KEYS");
  if (keys2) {
    const parsed = JSON.parse(keys2);
    const first = parsed.default ?? Object.values(parsed)[0];
    if (first) return first;
  }
  throw new Error("서비스 키 환경변수가 없어요");
}
var admin = null;
function serviceClient() {
  admin ??= cc()(Deno.env.get("SUPABASE_URL"), serviceKey(), {
    auth: { persistSession: false, autoRefreshToken: false }
  });
  return admin;
}
async function requireUser(req) {
  const auth = req.headers.get("authorization") ?? "";
  const token = auth.replace(/^Bearer\s+/i, "");
  if (!token) throw new HttpError(401, "로그인이 필요해요");
  const { data, error } = await serviceClient().auth.getUser(token);
  if (error || !data.user) throw new HttpError(401, "로그인이 필요해요 (토큰이 만료됐거나 올바르지 않아요)");
  return { id: data.user.id, email: data.user.email ?? null, token };
}
function anonKey() {
  const legacy = Deno.env.get("SUPABASE_ANON_KEY");
  if (legacy) return legacy;
  const keys2 = Deno.env.get("SUPABASE_PUBLISHABLE_KEYS");
  if (keys2) {
    const parsed = JSON.parse(keys2);
    const first = parsed.default ?? Object.values(parsed)[0];
    if (first) return first;
  }
  throw new Error("공개 키 환경변수가 없어요");
}
function userClient(token) {
  return cc()(Deno.env.get("SUPABASE_URL"), anonKey(), {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false }
  });
}
function kstToday() {
  return new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10);
}
function kstNowHHMM() {
  return new Date(Date.now() + 9 * 36e5).toISOString().slice(11, 16);
}
async function must(p) {
  const { data, error } = await p;
  if (error) throw error;
  return data;
}
async function loadWorkplace(db, workplaceId, today = kstToday()) {
  const wp = await must(db.from("workplaces").select("*").eq("id", workplaceId).single());
  const since = new Date(Date.parse(today) - 430 * 864e5).toISOString().slice(0, 10);
  const results = await Promise.all(
    WORKPLACE_TABLES.map((t) => {
      let q = db.from(t).select("*").eq("workplace_id", workplaceId);
      if (t === "attendance_records") q = q.gte("date", since);
      if (t === "notifications") q = q.order("created_at", { ascending: false }).limit(200);
      return must(q.limit(5e3)).then((data) => [t, data]);
    })
  );
  const rows = { workplace: wp, ...Object.fromEntries(results) };
  return { rows, state: rowsToState(rows) };
}
async function ownerWorkplace(db, userId) {
  const { data, error } = await db.from("workplaces").select("*").eq("owner_id", userId).maybeSingle();
  if (error) throw error;
  return data;
}
async function pushNotification(db, n) {
  await must(db.from("notifications").insert(n));
}

// supabase/functions/api/ai-answer.ts
function toAiAnswer(content, checkedAt) {
  let text2 = "";
  const seen = /* @__PURE__ */ new Map();
  for (const block of content) {
    if (block.type !== "text") continue;
    text2 += block.text;
    for (const c of block.citations ?? []) {
      if (c.type === "web_search_result_location" && /^https:\/\//.test(c.url) && !seen.has(c.url)) seen.set(c.url, c.title?.trim() || c.url);
    }
  }
  const m = text2.match(/\[상태\s*:\s*(answer|insufficient_evidence|expert_required)\]/);
  let status3 = m?.[1] ?? "answer";
  text2 = text2.replace(/\[상태\s*:\s*[a-z_]+\]\s*/g, "").replace(/\*\*(.+?)\*\*/g, "$1").replace(/^#+\s*/gm, "").trim();
  const citations = [...seen].slice(0, 5).map(([url, title]) => ({ title, url, checkedAt }));
  if (status3 === "answer" && citations.length === 0) status3 = "insufficient_evidence";
  if (!text2) {
    status3 = "insufficient_evidence";
    text2 = "공식 자료에서 확인할 수 있는 근거를 찾지 못했어요. 노무 전문가와 확인해 주세요.";
  }
  return { status: status3, text: text2, citations };
}

// supabase/functions/api/ai-model.ts
var DEFAULT_AI_MODEL = "claude-haiku-5-5";
var ALLOWED = /^claude-(haiku|sonnet|opus)-5(-5)?$/;
function pickModel(env) {
  const m = (env ?? "").trim();
  return ALLOWED.test(m) ? m : DEFAULT_AI_MODEL;
}
function modelProfile(model) {
  const haiku = model.startsWith("claude-haiku-");
  return {
    searchTool: haiku ? "web_search_20250305" : "web_search_20260209",
    maxSearches: haiku ? 2 : 4,
    serverFallback: model.startsWith("claude-opus-")
  };
}
var isCreditError = (message) => /credit balance is too low|insufficient (credit|balance)|purchase credits/i.test(message);

// supabase/functions/_shared/lawnames.ts
var LAW_NAMES = {
  퇴직급여법: "근로자퇴직급여 보장법",
  징수법: "고용보험 및 산업재해보상보험의 보험료징수 등에 관한 법률",
  "징수법 시행령": "고용보험 및 산업재해보상보험의 보험료징수 등에 관한 법률 시행령",
  기간제법: "기간제 및 단시간근로자 보호 등에 관한 법률",
  "기간제법 시행령": "기간제 및 단시간근로자 보호 등에 관한 법률 시행령",
  외국인고용법: "외국인근로자의 고용 등에 관한 법률",
  남녀고용평등법: "남녀고용평등과 일ㆍ가정 양립 지원에 관한 법률",
  "남녀고용평등법 시행령": "남녀고용평등과 일ㆍ가정 양립 지원에 관한 법률 시행령",
  고령자고용법: "고용상 연령차별금지 및 고령자고용촉진에 관한 법률",
  건강진단규칙: "식품위생 분야 종사자의 건강진단 규칙",
  공휴일규정: "관공서의 공휴일에 관한 규정"
};
var lawFullName = (law) => LAW_NAMES[law] ?? law;
function lawUrl(law, article) {
  const name = encodeURIComponent(lawFullName(law).replace(/\s+/g, ""));
  return `https://www.law.go.kr/법령/${name}${article ? `/${encodeURIComponent(article)}` : ""}`;
}

// supabase/functions/api/ai-ground.ts
var sourceUrl = (s) => !s ? "https://www.law.go.kr" : s.url && /^https:\/\//.test(s.url) ? s.url : s.law ? lawUrl(s.law, s.article) : "https://www.law.go.kr";
var sourceLabel = (s) => [s.law ? lawFullName(s.law) : s.ref, s.article].filter(Boolean).join(" ");
var valueText = (v) => typeof v === "object" && v !== null ? JSON.stringify(v) : String(v);
function buildCorpus(rules, resolve, faqs) {
  const docs = [];
  const ruleUrl = /* @__PURE__ */ new Map();
  for (const r of rules) {
    const v = resolve(r.id);
    if (!v.ok) continue;
    const src = v.sources ?? [];
    const basis = src.slice(0, 3).map((s) => `${sourceLabel(s)}${s.quote ? ` "${s.quote}"` : ""}`).join("; ");
    const url = sourceUrl(src[0]);
    ruleUrl.set(r.id, url);
    docs.push({
      id: `R:${r.id}`,
      title: `${r.label}${src[0] ? ` (${sourceLabel(src[0])})` : ""}`,
      text: `${r.label}: ${valueText(v.value)}${r.unit ? ` [${r.unit}]` : ""}${basis ? ` · 근거: ${basis}` : ""}${v.note ? ` · 참고: ${v.note}` : ""}`,
      url
    });
  }
  for (const f of faqs) {
    docs.push({
      id: `F:${f.id}`,
      title: `자주 묻는 질문 — ${f.q} (${f.basis})`,
      text: `질문: ${f.q} · 답: ${f.oneLine} · 할 일: ${f.todo.join(", ")} · 근거: ${f.basis}${f.expert ? " · 노무 전문가 확인 권장" : ""}`,
      url: f.ruleIds.map((id) => ruleUrl.get(id)).find(Boolean) ?? "https://www.law.go.kr"
    });
  }
  return docs;
}
var corpusText = (docs) => docs.map((d) => `[${d.id}] ${d.text}`).join("\n");
var ANSWER_SCHEMA = {
  type: "object",
  properties: {
    status: { type: "string", enum: ["answer", "insufficient_evidence", "expert_required"] },
    text: { type: "string", description: "한국어 존댓말 평문 답변 (마크다운 없이, 600자 안팎)" },
    sources: { type: "array", items: { type: "string" }, description: "답에 실제로 쓴 근거 자료 번호 (예: R:minimumWage.hourly, F:FAQ2)" }
  },
  required: ["status", "text", "sources"]
};
var STATUSES = /* @__PURE__ */ new Set(["answer", "insufficient_evidence", "expert_required"]);
function toGroundedAnswer(raw, docs, checkedAt) {
  const o = raw && typeof raw === "object" ? raw : {};
  let status3 = typeof o.status === "string" && STATUSES.has(o.status) ? o.status : "insufficient_evidence";
  let text2 = (typeof o.text === "string" ? o.text : "").replace(/\[[RF]:[^\]]+\]/g, "").replace(/(^|[^\w])[RF]:[A-Za-z][\w.-]*/g, "$1").replace(/[ \t]*\(\s*\)/g, "").replace(/:[ \t]*,[ \t]*/g, ": ").replace(/[ \t]*,[ \t]*(?=,|\.|\n|$)/g, "").replace(/\n?[ \t]*·?[ \t]*근거:[ \t]*(?=\n|$)/g, "").replace(/[ \t]+$/gm, "").replace(/\*\*(.+?)\*\*/g, "$1").replace(/^#+\s*/gm, "").trim();
  const byId = new Map(docs.map((d) => [d.id, d]));
  const seen = /* @__PURE__ */ new Map();
  for (const id of Array.isArray(o.sources) ? o.sources : []) {
    const d = typeof id === "string" ? byId.get(id.replace(/^\[|\]$/g, "").trim()) : void 0;
    if (d && !seen.has(d.url)) seen.set(d.url, d.title);
  }
  const citations = [...seen].slice(0, 5).map(([url, title]) => ({ title, url, checkedAt }));
  if (status3 === "answer" && citations.length === 0) status3 = "insufficient_evidence";
  if (!text2) {
    status3 = "insufficient_evidence";
    text2 = "앱에 있는 공식 근거 자료에서 이 질문의 답을 찾지 못했어요. 노무 전문가와 확인해 주세요.";
  }
  return { status: status3, text: text2, citations };
}

// supabase/functions/api/gemini.ts
var DEFAULT_GEMINI_MODEL = "gemini-3.6-flash";
var FALLBACK_GEMINI_MODEL = "gemini-3.5-flash-lite";
var GEMINI_POLICY_FROM = "2026-11-10";
var ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models";
var PRIMARY_TIMEOUT_MS = 15e3;
var FALLBACK_TIMEOUT_MS = 3e4;
var TOTAL_BUDGET_MS = 95e3;
var LAST_TRY_IF_UNDER_MS = 4e4;
var LAST_TRY_PAUSE_MS = 2e3;
var PRIMARY_REST_MS = 6e5;
var primaryRestUntil = 0;
var lastAnsweredBy = "";
var lastGeminiAnswerModel = () => lastAnsweredBy;
function geminiConfigured() {
  return !!Deno.env.get("GEMINI_API_KEY");
}
function geminiModel() {
  const m = (Deno.env.get("GEMINI_MODEL") ?? "").trim();
  return /^gemini-[0-9][\w.-]*$/.test(m) ? m : DEFAULT_GEMINI_MODEL;
}
var SYSTEM = (docs) => `너는 한국 소상공인 사장님을 돕는 인사·노무 안내 도우미다. 서비스 이름은 사람샘각이다.

원칙:
- 아래 "근거 자료"에 적힌 내용만으로 답한다. 자료에 없는 조문 번호·금액·비율·날짜를 기억으로 만들지 않는다.
- 자료로 답할 수 없으면 status를 insufficient_evidence로 하고, 무엇을 노무 전문가나 고용노동부(국번 없이 1350)에 확인하면 되는지만 짧게 안내한다.
- 해고·징계의 정당성, 임금 체불 다툼, 괴롭힘·성희롱 신고, 산재 사고, 근로자성 판단, 체류자격 문제처럼 개별 사실관계에 따라 결론이 달라지는 질문은 결론을 내리지 말고 status를 expert_required로 한다 (자료에 있는 일반 기준은 함께 안내해도 된다).
- 자료의 값은 기준일(오늘) 시행 중인 값이다. 연도별로 바뀌는 값(최저임금, 보험료율 등)은 연도를 함께 적는다.
- 질문에 개인 이름·연락처 같은 개인정보가 있어도 되풀이하지 않는다.

답변:
- text: 한국어 존댓말 평문. 마크다운·표·자료 번호 없이 600자 안팎. 결론 한두 문장 → 근거(법령 이름과 조문) → 사장님이 할 일. 목록은 줄 앞에 "· ".
- sources: text에 실제로 쓴 자료의 번호만 (예: "R:minimumWage.hourly", "F:FAQ2"). 쓰지 않은 자료는 넣지 않는다.

근거 자료:
${corpusText(docs)}`;
var lastCheck = null;
async function checkGemini() {
  const key2 = Deno.env.get("GEMINI_API_KEY");
  const model = geminiModel();
  if (!key2) return { ok: false, model, detail: "GEMINI_API_KEY 없음" };
  if (lastCheck && Date.now() - lastCheck.at < 6e5) return lastCheck.result;
  let result;
  try {
    const r = await fetch(`${ENDPOINT}/${encodeURIComponent(model)}`, { headers: { "x-goog-api-key": key2 }, signal: AbortSignal.timeout(1e4) });
    const j = await r.json().catch(() => ({}));
    result = r.ok ? { ok: true, model, detail: j.displayName ?? "" } : { ok: false, model, detail: `${r.status} ${j.error?.status ?? ""}`.trim() };
  } catch {
    result = { ok: false, model, detail: "연결 실패" };
  }
  lastCheck = { at: Date.now(), result };
  return result;
}
function logFailure(model, what) {
  console.warn(`[gemini] ${model} 실패: ${what}`);
}
async function callModel(key2, model, body, timeoutMs) {
  let r;
  try {
    r = await fetch(`${ENDPOINT}/${encodeURIComponent(model)}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key2 },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs)
    });
  } catch (e) {
    const timeout = e instanceof DOMException && (e.name === "TimeoutError" || e.name === "AbortError");
    logFailure(model, timeout ? `시간 초과 ${timeoutMs}ms` : "연결 실패");
    return {
      ok: false,
      retryable: true,
      error: timeout ? new HttpError(504, "AI 답변이 늦어지고 있어요. 잠시 뒤 다시 시도해 주세요.", { code: "AI_TIMEOUT" }) : new HttpError(502, "AI 답변을 받지 못했어요. 잠시 뒤 다시 시도해 주세요.", { code: "AI_ERROR" })
    };
  }
  const j = await r.json().catch(() => ({}));
  if (r.ok) return { ok: true, json: j };
  logFailure(model, `HTTP ${r.status} ${j.error?.status ?? ""}`.trim());
  const msg = j.error?.message ?? "";
  if (r.status === 401 || r.status === 403 || /API key/i.test(msg))
    return { ok: false, retryable: false, error: new HttpError(503, "AI 연결 설정을 확인해야 해요. 운영자에게 알려 주세요.", { code: "AI_NOT_CONFIGURED" }) };
  if (r.status === 429)
    return { ok: false, retryable: true, error: new HttpError(429, "오늘 무료 AI 이용량이 많아요. 잠시 뒤 다시 시도하거나 자주 묻는 질문을 이용해 주세요.", { code: "AI_BUSY" }) };
  return { ok: false, retryable: true, error: new HttpError(502, "AI 답변을 받지 못했어요. 잠시 뒤 다시 시도해 주세요.", { code: "AI_ERROR", status: r.status }) };
}
function readAnswer(model, j, docs, checkedAt) {
  const cand = j.candidates?.[0];
  if (j.promptFeedback?.blockReason || cand?.finishReason === "SAFETY" || cand?.finishReason === "PROHIBITED_CONTENT") {
    return { status: "expert_required", text: "이 질문에는 AI가 답하지 않았어요. 노무 전문가와 확인해 주세요.", citations: [] };
  }
  const text2 = (cand?.content?.parts ?? []).filter((p) => !p.thought && typeof p.text === "string").map((p) => p.text).join("");
  let parsed = null;
  try {
    parsed = JSON.parse(text2);
  } catch {
    parsed = null;
  }
  if (!parsed || typeof parsed !== "object" || typeof parsed.text !== "string" || !parsed.text.trim()) {
    logFailure(model, `빈 답·깨진 JSON (finishReason ${cand?.finishReason ?? "없음"})`);
    return null;
  }
  return toGroundedAnswer(parsed, docs, checkedAt);
}
async function askGemini(question, context, checkedAt, docs) {
  const key2 = Deno.env.get("GEMINI_API_KEY");
  if (!key2) throw new HttpError(503, "AI 상담이 아직 연결되지 않았어요. 자주 묻는 질문이나 노무 전문가 상담을 이용해 주세요.", { code: "AI_NOT_CONFIGURED" });
  const primary = geminiModel();
  const bodyFor = (model) => ({
    systemInstruction: { parts: [{ text: SYSTEM(docs) }] },
    contents: [{ role: "user", parts: [{ text: `기준일: ${checkedAt}
사업장: ${context.industry} · 직원 ${context.scale}
질문: ${question}` }] }],
    generationConfig: {
      responseMimeType: "application/json",
      responseJsonSchema: ANSWER_SCHEMA,
      maxOutputTokens: 4096,
      // thinkingLevel은 Gemini 3 이상에서만 (이전 모델에 보내면 오류). 자료 안에서 고르는 일이라 LOW로 충분하고 빠르다
      .../^gemini-([3-9]|\d\d)/.test(model) ? { thinkingConfig: { thinkingLevel: "LOW" } } : {}
    }
  });
  const fallbackOnly = primary === FALLBACK_GEMINI_MODEL || Date.now() < primaryRestUntil;
  const tries = fallbackOnly ? [FALLBACK_GEMINI_MODEL, FALLBACK_GEMINI_MODEL] : [primary, FALLBACK_GEMINI_MODEL, primary];
  const started = Date.now();
  let lastError = new HttpError(502, "AI 답변을 받지 못했어요. 잠시 뒤 다시 시도해 주세요.", { code: "AI_ERROR" });
  for (let i = 0; i < tries.length; i++) {
    const elapsed = Date.now() - started;
    const isLast = i === tries.length - 1 && i > 0;
    if (isLast) {
      if (elapsed > LAST_TRY_IF_UNDER_MS) break;
      await new Promise((r) => setTimeout(r, LAST_TRY_PAUSE_MS));
    }
    const timeout = Math.min(i === 0 ? PRIMARY_TIMEOUT_MS : FALLBACK_TIMEOUT_MS, TOTAL_BUDGET_MS - (Date.now() - started));
    if (timeout < 5e3) break;
    const res = await callModel(key2, tries[i], bodyFor(tries[i]), timeout);
    if (!res.ok) {
      lastError = res.error;
      if (!res.retryable) break;
      if (tries[i] === primary && primary !== FALLBACK_GEMINI_MODEL && res.error.status === 429) {
        primaryRestUntil = Date.now() + PRIMARY_REST_MS;
        for (let k = i + 1; k < tries.length; k++) if (tries[k] === primary) tries[k] = FALLBACK_GEMINI_MODEL;
      }
      continue;
    }
    const answer = readAnswer(tries[i], res.json, docs, checkedAt);
    if (answer) {
      lastAnsweredBy = tries[i];
      return answer;
    }
  }
  throw lastError;
}

// supabase/functions/api/ai.ts
var AnthropicCtor = null;
function setAnthropic(ctor) {
  AnthropicCtor = ctor;
}
var aiModel = () => pickModel(Deno.env.get("ANTHROPIC_MODEL"));
var AI_DAILY_LIMIT = 20;
var TIMEOUT_MS = 9e4;
var AI_SOURCES = [
  "law.go.kr",
  // 국가법령정보센터
  "moel.go.kr",
  // 고용노동부
  "minimumwage.go.kr",
  // 최저임금위원회
  "4insure.or.kr",
  // 4대사회보험 정보연계센터
  "comwel.or.kr",
  // 근로복지공단
  "ei.go.kr",
  // 고용보험
  "nhis.or.kr",
  // 국민건강보험공단
  "nps.or.kr",
  // 국민연금공단
  "nts.go.kr",
  // 국세청
  "hikorea.go.kr",
  // 하이코리아(체류)
  "eps.go.kr"
  // 고용허가제
];
function claudeConfigured() {
  return !!AnthropicCtor && !!Deno.env.get("ANTHROPIC_API_KEY");
}
function aiProvider(today) {
  const gemini = geminiConfigured() && today >= GEMINI_POLICY_FROM;
  if (Deno.env.get("AI_PROVIDER") === "anthropic" && claudeConfigured()) return "anthropic";
  if (gemini) return "gemini";
  if (claudeConfigured()) return "anthropic";
  return null;
}
var aiConfigured = (today) => aiProvider(today) !== null;
var SYSTEM2 = `너는 한국 소상공인 사장님을 돕는 인사·노무 안내 도우미다. 서비스 이름은 사람샘각이다.

원칙:
- 반드시 web_search로 공식 자료(국가법령정보센터 법령·고용노동부·4대보험 기관 등)를 찾아 확인한 내용만 안내한다. 기억에 의존해 조문 번호·금액·비율을 만들지 않는다.
- 2026년 현재 시행 중인 기준으로 답한다. 연도별로 바뀌는 값(최저임금, 보험료율 등)은 연도를 함께 적는다.
- 해고·징계의 정당성, 임금 체불 다툼, 괴롭힘·성희롱 신고, 산재 사고, 근로자성 판단, 체류자격 문제처럼 개별 사실관계에 따라 결론이 달라지는 질문은 결론을 내리지 말고 확인할 점과 준비할 기록만 안내하고 노무 전문가 상담을 권한다.
- 공식 자료에서 근거를 찾지 못하면 추측하지 말고 근거가 부족하다고 말한다.
- 질문에 개인 이름·연락처·주민번호 같은 개인정보가 있어도 되풀이하지 않는다.

답변 형식:
- 첫 줄에 상태 표시 하나만 쓴다: [상태:answer] 또는 [상태:insufficient_evidence] 또는 [상태:expert_required]
  · answer: 공식 자료로 확인한 일반 안내
  · insufficient_evidence: 공식 자료에서 근거를 찾지 못함
  · expert_required: 개별 사안 판단이 필요해 전문가 확인이 필요함 (일반적인 확인 사항은 함께 안내해도 된다)
- 그다음 한국어 존댓말로, 마크다운 제목·굵은 글씨·표 없이 평문으로 쓴다. 목록이 필요하면 줄 앞에 "· "를 쓴다.
- 600자 안팎으로 핵심만: 결론 한두 문장 → 근거(법령 이름과 조문) → 사장님이 할 일.`;
async function askClaude(question, context, checkedAt, signal) {
  const apiKey = Deno.env.get("ANTHROPIC_API_KEY");
  if (!AnthropicCtor || !apiKey) throw new HttpError(503, "AI 상담이 아직 연결되지 않았어요. 자주 묻는 질문이나 노무 전문가 상담을 이용해 주세요.", { code: "AI_NOT_CONFIGURED" });
  const client = new AnthropicCtor({ apiKey, timeout: TIMEOUT_MS, maxRetries: 1 });
  const messages = [
    { role: "user", content: `사업장: ${context.industry} · 직원 ${context.scale}
질문: ${question}` }
  ];
  const model = aiModel();
  const p = modelProfile(model);
  const search = {
    name: "web_search",
    max_uses: p.maxSearches,
    allowed_domains: AI_SOURCES,
    user_location: { type: "approximate", country: "KR", timezone: "Asia/Seoul" }
  };
  try {
    for (let turn = 0; turn < 3; turn++) {
      const res = await client.beta.messages.create(
        {
          model,
          max_tokens: 8e3,
          // Opus만: 안전 분류기가 거절하면 Anthropic이 권장하는 다른 모델로 서버에서 다시 시도한다
          ...p.serverFallback ? { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" } : {},
          output_config: { effort: "medium" },
          system: SYSTEM2,
          tools: [p.searchTool === "web_search_20260209" ? { type: "web_search_20260209", ...search } : { type: "web_search_20250305", ...search }],
          messages
        },
        { signal }
      );
      if (res.stop_reason === "refusal") {
        return {
          status: "expert_required",
          text: "이 질문에는 AI가 답하지 않았어요. 노무 전문가와 확인해 주세요.",
          citations: []
        };
      }
      if (res.stop_reason === "pause_turn") {
        messages.push({ role: "assistant", content: res.content });
        continue;
      }
      return toAiAnswer(res.content, checkedAt);
    }
    return toAiAnswer([], checkedAt);
  } catch (e) {
    if (e instanceof HttpError) throw e;
    if (AnthropicCtor && e instanceof AnthropicCtor.APIConnectionTimeoutError) throw new HttpError(504, "AI 답변이 늦어지고 있어요. 잠시 뒤 다시 시도해 주세요.", { code: "AI_TIMEOUT" });
    if (AnthropicCtor && e instanceof AnthropicCtor.RateLimitError) throw new HttpError(429, "AI 이용량이 많아요. 잠시 뒤 다시 시도해 주세요.", { code: "AI_BUSY" });
    if (AnthropicCtor && e instanceof AnthropicCtor.AuthenticationError) throw new HttpError(503, "AI 연결 설정을 확인해야 해요. 운영자에게 알려 주세요.", { code: "AI_NOT_CONFIGURED" });
    if (AnthropicCtor && e instanceof AnthropicCtor.APIError && isCreditError(e.message))
      throw new HttpError(503, "AI 상담 이용량을 다 썼어요. 자주 묻는 질문이나 노무 전문가 상담을 이용해 주세요.", { code: "AI_CREDIT_EMPTY" });
    if (AnthropicCtor && e instanceof AnthropicCtor.APIError) throw new HttpError(502, "AI 답변을 받지 못했어요. 잠시 뒤 다시 시도해 주세요.", { code: "AI_ERROR", status: e.status });
    throw e;
  }
}

// supabase/functions/_shared/kakao-core.ts
var KAKAO_SCOPE = "talk_message";
var KAKAO_POLICY_FROM = "2026-11-08";
var RETURN_ORIGINS = ["https://saram.dreamhelixion.com", "https://ai-labor-management.github.io", "http://localhost:5173", "http://localhost:4173", "http://localhost:4175"];
var STATE_TTL_MS = 10 * 6e4;
var b64url = (b) => btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
async function hmac(secret, data) {
  const key2 = await crypto.subtle.importKey("raw", new TextEncoder().encode(`kakao-state:${secret}`), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64url(new Uint8Array(await crypto.subtle.sign("HMAC", key2, new TextEncoder().encode(data))));
}
async function signState(secret, userId, returnTo, now = Date.now()) {
  const body = b64url(new TextEncoder().encode(JSON.stringify({ u: userId, r: returnTo, e: now + STATE_TTL_MS })));
  return `${body}.${await hmac(secret, body)}`;
}
function safeReturn(v, siteUrl) {
  if (typeof v === "string") {
    try {
      const u = new URL(v);
      if (RETURN_ORIGINS.includes(u.origin)) return u.toString();
    } catch {
    }
  }
  return `${siteUrl}/owner/deadlines`;
}
function memoTemplate(text2, siteUrl, path) {
  const url = `${siteUrl}${path}`;
  return { object_type: "text", text: text2.slice(0, 200), link: { web_url: url, mobile_web_url: url }, button_title: "사람샘각에서 보기" };
}
var tokenErrorCode = (error) => error === "invalid_grant" ? "TOKEN_EXPIRED" : "TOKEN_FAILED";
async function recordAdminSend(db, userId, kind, on) {
  try {
    const { error } = await db.from("admin_kakao_log").insert({ user_id: userId, kind, sent_on: on });
    if (!error) return true;
    console.warn("[kakao] 관리자 카톡 기록 실패", error.message);
  } catch (e) {
    console.warn("[kakao] 관리자 카톡 기록 실패", e instanceof Error ? e.message : e);
  }
  return false;
}

// supabase/functions/_shared/kakao.ts
var SITE_URL = (Deno.env.get("SITE_URL") ?? "https://saram.dreamhelixion.com").replace(/\/$/, "");
var AUTH_HOST = "https://kauth.kakao.com";
var API_HOST = "https://kapi.kakao.com";
function keys() {
  return { restKey: Deno.env.get("KAKAO_REST_KEY") ?? "", secret: Deno.env.get("KAKAO_CLIENT_SECRET") ?? "" };
}
function kakaoConfigured() {
  const k = keys();
  return !!k.restKey && !!k.secret;
}
function callbackUrl() {
  return `${Deno.env.get("SUPABASE_URL")}/functions/v1/public-api/kakao/callback`;
}
var safeReturn2 = (v) => safeReturn(v, SITE_URL);
async function checkKakaoKeys() {
  if (!kakaoConfigured()) return { ok: false, detail: "KAKAO_REST_KEY·KAKAO_CLIENT_SECRET 없음" };
  try {
    const r = await fetch(`${AUTH_HOST}/oauth/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=utf-8" },
      body: new URLSearchParams({ grant_type: "authorization_code", client_id: keys().restKey, client_secret: keys().secret, redirect_uri: callbackUrl(), code: "saram-selfcheck-invalid-code" }),
      signal: AbortSignal.timeout(1e4)
    });
    const j = await r.json().catch(() => ({}));
    if (j.error === "invalid_grant") return { ok: true, detail: "키 정상 (시험용 가짜 코드는 거절됨)" };
    return { ok: false, detail: `${j.error ?? r.status} ${j.error_code ?? ""} ${j.error_description ?? ""}`.trim() };
  } catch {
    return { ok: false, detail: "연결 실패" };
  }
}
async function authorizeUrl(userId, returnTo) {
  const q = new URLSearchParams({
    client_id: keys().restKey,
    redirect_uri: callbackUrl(),
    response_type: "code",
    scope: KAKAO_SCOPE,
    state: await signState(keys().secret, userId, returnTo)
  });
  return `${AUTH_HOST}/oauth/authorize?${q}`;
}
var KakaoError = class extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
  code;
};
async function tokenRequest(params) {
  const r = await fetch(`${AUTH_HOST}/oauth/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded;charset=utf-8" },
    body: new URLSearchParams({ client_id: keys().restKey, client_secret: keys().secret, ...params }),
    signal: AbortSignal.timeout(15e3)
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new KakaoError(tokenErrorCode(j.error), `${j.error ?? r.status} ${j.error_description ?? ""}`.trim());
  return j;
}
async function accessToken(db, userId) {
  const { data: refresh, error } = await db.rpc("kakao_link_token", { p_user: userId });
  if (error) throw error;
  if (!refresh) throw new HttpError(404, "카카오톡 알림이 연결돼 있지 않아요", { code: "KAKAO_NOT_LINKED" });
  const t = await tokenRequest({ grant_type: "refresh_token", refresh_token: refresh });
  if (t.refresh_token) {
    const { error: e2 } = await db.rpc("kakao_link_save", { p_user: userId, p_refresh: t.refresh_token, p_expires_in: t.refresh_token_expires_in ?? null, p_connect: false });
    if (e2) throw e2;
  }
  if (!t.access_token) throw new KakaoError("TOKEN_FAILED", "접근 토큰을 받지 못했어요");
  return t.access_token;
}
async function sendMemo(db, userId, text2, path = "/owner/deadlines") {
  const token = await accessToken(db, userId);
  const r = await fetch(`${API_HOST}/v2/api/talk/memo/default/send`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/x-www-form-urlencoded;charset=utf-8" },
    body: new URLSearchParams({ template_object: JSON.stringify(memoTemplate(text2, SITE_URL, path)) }),
    signal: AbortSignal.timeout(15e3)
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.result_code !== 0) throw new KakaoError("SEND_FAILED", `${j.code ?? r.status} ${j.msg ?? ""}`.trim());
}
async function recordResult(db, userId, on, e) {
  if (e instanceof KakaoError && e.code === "TOKEN_EXPIRED") {
    await db.from("kakao_links").delete().eq("user_id", userId);
    return;
  }
  await db.from("kakao_links").update({ last_sent_on: on, last_status: e ? "failed" : "sent", last_detail: e ? String(e instanceof Error ? e.message : e).slice(0, 300) : "" }).eq("user_id", userId);
}
async function linkStatus(db, userId) {
  const { data, error } = await db.from("kakao_links").select("connected_at, refresh_expires_at, last_sent_on, last_status, last_detail").eq("user_id", userId).maybeSingle();
  if (error) throw error;
  return {
    configured: kakaoConfigured(),
    policyFrom: KAKAO_POLICY_FROM,
    connected: !!data,
    connectedAt: data?.connected_at ?? null,
    expiresAt: data?.refresh_expires_at ?? null,
    lastSentOn: data?.last_sent_on ?? null,
    lastStatus: data?.last_status ?? null,
    lastDetail: data?.last_detail ?? ""
  };
}

// supabase/functions/_shared/datagokr-core.ts
function itemsOf(json2) {
  const body = json2?.response?.body;
  const items = body?.items;
  if (!items || typeof items !== "object") return [];
  const it = items.item;
  if (Array.isArray(it)) return it;
  return it && typeof it === "object" ? [it] : [];
}
function resultCode(json2) {
  const h = json2?.response?.header;
  return h?.resultCode != null ? String(h.resultCode) : null;
}
function parseHolidays(json2) {
  const seen = /* @__PURE__ */ new Map();
  for (const it of itemsOf(json2)) {
    if (String(it.isHoliday ?? "Y") !== "Y") continue;
    const d = String(it.locdate ?? "");
    if (!/^\d{8}$/.test(d)) continue;
    const date = `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}`;
    const name = String(it.dateName ?? "").trim() || "공휴일";
    seen.set(date, seen.has(date) ? `${seen.get(date)}·${name}` : name);
  }
  return [...seen].sort(([a], [b]) => a.localeCompare(b)).map(([date, name]) => ({ date, name }));
}
var iso8 = (v) => {
  const d = String(v ?? "");
  return /^\d{8}$/.test(d) ? `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}` : "";
};
function parseRegions(json2, level) {
  const out = [];
  for (const it of itemsOf(json2)) {
    const code = String(it.code ?? (level === "sido" ? it.lDongRegnCd : it.lDongSignguCd) ?? "").trim();
    const name = String(it.name ?? (level === "sido" ? it.lDongRegnNm : it.lDongSignguNm) ?? "").trim();
    if (!code || !name || !(level === "sido" ? /^\d{2}$/ : /^\d{3}$/).test(code)) continue;
    if (!out.some((r) => r.code === code)) out.push({ code, name });
  }
  return out.sort((a, b) => a.code.localeCompare(b.code));
}
function parseFestivals(json2) {
  const out = [];
  for (const it of itemsOf(json2)) {
    const start = iso8(it.eventstartdate);
    const end = iso8(it.eventenddate) || start;
    const title = String(it.title ?? "").trim();
    if (!start || !title) continue;
    out.push({ id: String(it.contentid ?? `${title}-${start}`), title: title.slice(0, 120), start, end, addr: [it.addr1, it.addr2].map((x) => String(x ?? "").trim()).filter(Boolean).join(" ").slice(0, 160) });
  }
  return out;
}

// supabase/functions/_shared/datagokr.ts
var dataGoKrConfigured = () => !!Deno.env.get("DATA_GO_KR_KEY");
var rawKey = () => (Deno.env.get("DATA_GO_KR_KEY") ?? "").trim();
var key = () => {
  const k = rawKey();
  if (!k.includes("%")) return k;
  try {
    return decodeURIComponent(k);
  } catch {
    return k;
  }
};
var keyShape = () => {
  const k = rawKey();
  return { length: k.length, encodedForm: k.includes("%"), hasPlusSlashEq: /[+/=]/.test(k), hasSpace: /\s/.test(Deno.env.get("DATA_GO_KR_KEY") ?? "") };
};
var redact = (text2) => [rawKey(), key()].filter(Boolean).reduce((t, k) => t.replaceAll(k, "***"), text2);
var HOLIDAY_URL = "https://apis.data.go.kr/B090041/openapi/service/SpcdeInfoService/getRestDeInfo";
var FESTIVAL_URL = "https://apis.data.go.kr/B551011/KorService2/searchFestival2";
var LDONG_URL = "https://apis.data.go.kr/B551011/KorService2/ldongCode2";
var TOUR = { MobileOS: "ETC", MobileApp: "saram-saemgak" };
async function getJson(url, params) {
  const q = new URLSearchParams({ serviceKey: key(), _type: "json", ...params });
  const r = await fetch(`${url}?${q}`, { signal: AbortSignal.timeout(15e3) });
  const text2 = await r.text();
  let body = null;
  try {
    body = JSON.parse(text2);
  } catch {
    body = null;
  }
  return { status: r.status, body, text: redact(text2).slice(0, 1500) };
}
var loadedAt = 0;
async function ensureHolidays(db) {
  if (Date.now() - loadedAt < 36e5) return;
  loadedAt = Date.now();
  const { data, error } = await db.from("holidays_api").select("date, name").order("date");
  if (error || !data) return;
  engine.registerHolidays(data);
}
async function checkDataGoKr() {
  if (!dataGoKrConfigured()) return { ok: false, detail: "DATA_GO_KR_KEY 없음" };
  const out = { keyShape: keyShape() };
  try {
    const h = await getJson(HOLIDAY_URL, { solYear: "2026", numOfRows: "50", pageNo: "1" });
    out.holidays = { status: h.status, resultCode: resultCode(h.body), parsed: parseHolidays(h.body).length, sample: h.text.slice(0, 600) };
  } catch (e) {
    out.holidays = { error: e instanceof Error ? e.message : String(e) };
  }
  try {
    const f = await getJson(FESTIVAL_URL, { ...TOUR, eventStartDate: "20261101", lDongRegnCd: "11", numOfRows: "3", pageNo: "1", arrange: "A" });
    out.festivals = { status: f.status, resultCode: resultCode(f.body), parsed: parseFestivals(f.body).length, sample: f.text.slice(0, 900) };
    const g = await getJson(LDONG_URL, { ...TOUR, numOfRows: "3", pageNo: "1", lDongRegnCd: "11" });
    out.regions = { status: g.status, resultCode: resultCode(g.body), parsed: parseRegions(g.body, "sigungu").length, sample: g.text.slice(0, 500) };
  } catch (e) {
    out.festivals = { error: e instanceof Error ? e.message : String(e) };
  }
  return { ok: true, ...out };
}

// supabase/functions/_shared/lawwatch-core.ts
var normNo = (no) => {
  const s = String(no ?? "").trim();
  return /^\d+$/.test(s) ? String(Number(s)) : s;
};
var noOf = (lawNumber) => {
  const m = lawNumber?.match(/제(\d+)호/);
  return m ? normNo(m[1]) : null;
};
function lawRefs(rules) {
  const m = /* @__PURE__ */ new Map();
  for (const r of rules)
    for (const v of r.values)
      for (const s of v.sources ?? []) {
        if (s.type !== "law" || !s.law) continue;
        const article = s.article?.trim() || null;
        const key2 = `${s.law}#${article ?? ""}`;
        const ref = m.get(key2) ?? { key: key2, law: s.law, lawFull: lawFullName(s.law), article, verifiedNo: null, scheduledFrom: [], ruleIds: [] };
        if (s.check?.versionStatus === "scheduled") {
          const from = s.check.versionFrom;
          if (from && !ref.scheduledFrom.includes(from)) ref.scheduledFrom.push(from);
        } else {
          const no = noOf(s.check?.lawNumber);
          if (no && (!ref.verifiedNo || Number(no) > Number(ref.verifiedNo))) ref.verifiedNo = no;
        }
        if (!ref.ruleIds.includes(r.id)) ref.ruleIds.push(r.id);
        m.set(key2, ref);
      }
  return [...m.values()].sort((a, b) => a.key.localeCompare(b.key));
}
function joCode(article) {
  const m = article.match(/^제(\d+)조(?:의(\d+))?$/);
  return m ? m[1].padStart(4, "0") + (m[2] ?? "0").padStart(2, "0") : null;
}
var ymd = (s) => {
  const d = String(s ?? "");
  return /^\d{8}$/.test(d) ? `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}` : "";
};
var sameName = (a, b) => {
  const n = (s) => s.replace(/\s+/g, "").replace(/[·ㆍ・]/g, "ㆍ");
  return n(a) === n(b);
};
var list = (v) => v == null ? [] : Array.isArray(v) ? v : [v];
function parseVersions(json2, fullName) {
  const rows = list(json2?.LawSearch?.law);
  const vs = rows.filter((x) => sameName(String(x["법령명한글"] ?? ""), fullName)).map((x) => ({
    status: String(x["현행연혁코드"] ?? ""),
    v: { mst: String(x["법령일련번호"] ?? ""), effective: ymd(x["시행일자"]), no: normNo(x["공포번호"]), promulgated: ymd(x["공포일자"]), kind: String(x["제개정구분명"] ?? "") }
  })).filter((x) => x.v.mst && x.v.effective);
  const current = vs.find((x) => x.status === "현행")?.v ?? null;
  const seen = /* @__PURE__ */ new Set();
  const upcoming = vs.filter((x) => x.status === "시행예정").map((x) => x.v).filter((v) => !seen.has(`${v.mst}@${v.effective}`) && !!seen.add(`${v.mst}@${v.effective}`)).sort((a, b) => a.effective.localeCompare(b.effective) || Number(a.no) - Number(b.no));
  return { current, upcoming };
}
function articleOf(json2, article) {
  const m = article.match(/^제(\d+)조(?:의(\d+))?$/);
  if (!m) return null;
  const law = json2?.["법령"];
  const units = list(law?.["조문"]?.["조문단위"]);
  const u = units.find(
    (x) => x["조문여부"] === "조문" && String(x["조문번호"]) === String(Number(m[1])) && String(x["조문가지번호"] ?? "").replace(/^0+/, "") === (m[2] ? String(Number(m[2])) : "")
  );
  if (!u) return null;
  const parts2 = [];
  const add = (v) => {
    for (const s of list(v)) if (typeof s === "string") parts2.push(s);
    else if (Array.isArray(s)) s.forEach(add);
  };
  add(u["조문내용"]);
  for (const h of list(u["항"])) {
    add(h["항내용"]);
    for (const ho of list(h["호"])) {
      add(ho["호내용"]);
      for (const mo of list(ho["목"])) add(mo["목내용"]);
    }
  }
  const text2 = parts2.map((s) => s.replace(/\s+/g, " ").trim()).filter(Boolean).join("\n");
  return text2 ? { text: text2, changedFlag: u["조문변경여부"] === "Y" } : null;
}
async function hashText(text2) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text2));
  return [...new Uint8Array(buf)].slice(0, 8).map((b) => b.toString(16).padStart(2, "0")).join("");
}
var FLAGGED = ["changed", "amended", "upcoming", "missing"];
function judge(ref, prev, now) {
  let bh = prev?.baseline_hash ?? null;
  let bn = prev?.baseline_no ?? null;
  const { version: v, article: a } = now;
  const target = ref.verifiedNo;
  let note = "";
  if (ref.article && a) {
    if (target ? v.no === target && (bn !== target || !bh) : !bh) {
      bh = a.hash;
      bn = v.no;
    } else if (bh && a.hash !== bh && ref.scheduledFrom.includes(v.effective)) {
      bh = a.hash;
      bn = v.no;
      note = `${v.effective} 시행 예정이던 개정이 시행됐어요 (rules.json에 반영돼 있음).`;
    }
  }
  const pending = now.upcoming.filter((u) => !u.known);
  const soon = pending.length ? ` 또 ${pending.map((u) => `${u.effective}부터 바뀌는 개정(제${u.no}호)`).join("·")}이 공포됐어요.` : "";
  const out = (status3, detail) => ({ status: status3, detail: detail.trim(), baseline_hash: bh, baseline_no: bn });
  if (ref.article && !a) return out("missing", `지금 시행 중인 ${ref.lawFull}(제${v.no}호)에서 ${ref.article}를 찾지 못했어요. 삭제·이동됐는지 원문을 확인해 주세요.`);
  if (a && bh && a.hash !== bh)
    return out("changed", `검증한 원문(제${bn}호)과 지금 시행 중인 조문(제${v.no}호, ${v.effective} 시행)이 달라요. 원문을 확인하고 rules.json을 고쳐 주세요.${soon}`);
  if (target && v.no !== target && !(a && bh))
    return out(
      "amended",
      `검증 뒤 법령이 개정됐어요 (제${target}호 → 제${v.no}호, ${v.effective} 시행).${a ? a.changedFlag ? " 법제처 표시로는 이 조문도 바뀌었어요." : " 법제처 표시로는 이 조문은 그대로예요." : ""} 원문을 확인해 주세요.${soon}`
    );
  if (pending.length) return out("upcoming", `${pending.map((u) => `${u.effective}부터 이 조문이 바뀌어요 (제${u.no}호, ${u.promulgated} 공포)`).join(" · ")}. 시행 전에 rules.json에 반영해 주세요.`);
  if (target && v.no !== target) note += ` 법령은 개정됐지만(제${v.no}호) 이 조문은 검증한 원문 그대로예요.`;
  return out("ok", note || "검증한 원문과 같아요.");
}
async function pool(items, n, fn) {
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(n, items.length) }, async () => {
      while (i < items.length) await fn(items[i++]);
    })
  );
}
async function runWatch(refs, prev, drf2, opts = {}) {
  let calls = 0;
  const call = (p, q) => {
    calls++;
    return drf2(p, q);
  };
  const byLaw = /* @__PURE__ */ new Map();
  for (const r of refs) byLaw.set(r.lawFull, [...byLaw.get(r.lawFull) ?? [], r]);
  const versions = /* @__PURE__ */ new Map();
  await pool([...byLaw.keys()], opts.concurrency ?? 4, async (full) => {
    try {
      versions.set(full, parseVersions(await call("lawSearch.do", { target: "eflaw", query: full, display: "100", nw: "1,2,3" }), full));
    } catch (e) {
      versions.set(full, e instanceof Error ? e : new Error(String(e)));
    }
  });
  const texts = /* @__PURE__ */ new Map();
  const fetchArticle = (v, article) => {
    const k = `${v.mst}@${v.effective}#${article}`;
    if (!texts.has(k)) texts.set(k, call("lawService.do", { target: "eflaw", MST: v.mst, efYd: v.effective.replaceAll("-", ""), JO: joCode(article) ?? "" }).then((j) => articleOf(j, article)));
    return texts.get(k);
  };
  const rows = [];
  let errors = 0;
  await pool(refs, opts.concurrency ?? 4, async (ref) => {
    const base = { key: ref.key, law: ref.law, article: ref.article, law_full: ref.lawFull, rule_ids: ref.ruleIds, verified_no: ref.verifiedNo, url: lawUrl(ref.law, ref.article) };
    const p = prev.get(ref.key);
    const fail = (detail) => {
      errors++;
      return { ...base, status: "error", detail, current_no: null, current_effective: null, text_hash: null, article_text: null, upcoming: p?.upcoming ?? [], baseline_hash: p?.baseline_hash ?? null, baseline_no: p?.baseline_no ?? null };
    };
    const vs = versions.get(ref.lawFull);
    if (!vs || vs instanceof Error) return void rows.push(fail(`법령 목록을 받지 못했어요: ${vs instanceof Error ? vs.message : "응답 없음"}`.slice(0, 300)));
    if (!vs.current) return void rows.push(fail(`국가법령정보센터에서 '${ref.lawFull}'의 현행 판을 찾지 못했어요. 법령 이름이 바뀌었는지 확인해 주세요.`));
    if (ref.article && !joCode(ref.article)) return void rows.push(fail(`조문 번호 형식을 읽지 못했어요: ${ref.article}`));
    try {
      let article = null;
      const upcoming = [];
      if (ref.article) {
        const cur = await fetchArticle(vs.current, ref.article);
        article = cur ? { ...cur, hash: await hashText(cur.text) } : null;
        let before = article?.hash ?? null;
        for (const u of vs.upcoming) {
          const next = await fetchArticle(u, ref.article);
          const nextHash = next ? await hashText(next.text) : null;
          if (nextHash === before) continue;
          before = nextHash;
          upcoming.push({ effective: u.effective, no: u.no, promulgated: u.promulgated, kind: u.kind, known: ref.scheduledFrom.includes(u.effective), text: next?.text.slice(0, 4e3) ?? null });
        }
      }
      const j = judge(ref, p, { version: vs.current, article, upcoming });
      rows.push({
        ...base,
        ...j,
        current_no: vs.current.no,
        current_effective: vs.current.effective,
        text_hash: article?.hash ?? null,
        article_text: article?.text.slice(0, 4e3) ?? null,
        upcoming
      });
    } catch (e) {
      rows.push(fail(`조문을 받지 못했어요: ${e instanceof Error ? e.message : String(e)}`.slice(0, 300)));
    }
  });
  rows.sort((a, b) => a.key.localeCompare(b.key));
  return { rows, calls, errors };
}
function newlyFlagged(rows, prev) {
  return rows.filter((r) => {
    if (!FLAGGED.includes(r.status)) return false;
    const p = prev.get(r.key);
    if (!p || p.status !== r.status) return true;
    const before = new Set((p.upcoming ?? []).map((u) => `${u.no}@${u.effective}`));
    return r.upcoming.some((u) => !u.known && !before.has(`${u.no}@${u.effective}`));
  });
}
var STATUS_WORD = { ok: "그대로", changed: "원문 바뀜", amended: "법령 개정", upcoming: "개정 예정", missing: "조문 없음", error: "확인 실패" };
function alertText(flagged) {
  const first = flagged[0];
  if (!first) return "";
  const name = (r) => `${r.law}${r.article ? ` ${r.article}` : ""}(${STATUS_WORD[r.status]})`;
  return `[사람샘각 관리자] 법령 변경 감지 ${flagged.length}건: ${name(first)}${flagged.length > 1 ? ` 외 ${flagged.length - 1}건` : ""}. 관리자 화면에서 원문을 확인해 주세요.`;
}

// supabase/functions/_shared/lawapi.ts
var lawApiConfigured = () => !!Deno.env.get("LAW_API_OC");
var oc = () => (Deno.env.get("LAW_API_OC") ?? "").trim();
var REFERER = `${Deno.env.get("SUPABASE_URL") ?? "https://smbxhspzflnvncatdgjs.supabase.co"}/`;
async function drf(path, params, withReferer) {
  const q = new URLSearchParams({ OC: oc(), type: "JSON", ...params });
  const r = await fetch(`https://www.law.go.kr/DRF/${path}?${q}`, {
    headers: withReferer ? { Referer: REFERER } : {},
    signal: AbortSignal.timeout(15e3)
  });
  const text2 = await r.text();
  return { status: r.status, text: (oc() ? text2.replaceAll(oc(), "***") : text2).slice(0, 800) };
}
async function checkLawApi() {
  if (!lawApiConfigured()) return { ok: false, detail: "LAW_API_OC 없음" };
  const out = { ok: true };
  for (const withReferer of [true, false]) {
    try {
      out[withReferer ? "withReferer" : "noReferer"] = await drf("lawSearch.do", { target: "law", query: "근로기준법", display: "3" }, withReferer);
    } catch (e) {
      out[withReferer ? "withReferer" : "noReferer"] = { error: e instanceof Error ? e.message : String(e) };
    }
  }
  return out;
}
async function drfJson(path, params) {
  const q = new URLSearchParams({ OC: oc(), type: "JSON", ...params });
  const r = await fetch(`https://www.law.go.kr/DRF/${path}?${q}`, { headers: { Referer: REFERER }, signal: AbortSignal.timeout(2e4) });
  const text2 = await r.text();
  if (!r.ok) throw new Error(`법제처 ${path} HTTP ${r.status}`);
  try {
    return JSON.parse(text2);
  } catch {
    throw new Error(`법제처 응답을 읽지 못했어요: ${(oc() ? text2.replaceAll(oc(), "***") : text2).slice(0, 120)}`);
  }
}
async function runLawWatch(db, trigger) {
  if (!lawApiConfigured()) throw new Error("LAW_API_OC 없음");
  const started = Date.now();
  const refs = lawRefs(engine.allRules());
  const { data: prevRows, error: e0 } = await db.from("law_watch").select("key, baseline_hash, baseline_no, status, upcoming, status_since");
  if (e0) throw e0;
  const prev = new Map((prevRows ?? []).map((r) => [r.key, r]));
  const { rows, calls, errors } = await runWatch(refs, prev, drfJson, { concurrency: 4 });
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const fresh = newlyFlagged(rows, prev);
  const since = new Map((prevRows ?? []).map((r) => [r.key, r.status_since]));
  const { error: e1 } = await db.from("law_watch").upsert(
    rows.map((r) => ({
      ...r,
      upcoming: r.upcoming,
      checked_at: now,
      status_since: prev.get(r.key)?.status === r.status ? since.get(r.key) ?? now : now
    })),
    { onConflict: "key" }
  );
  if (e1) throw e1;
  const keep = new Set(rows.map((r) => r.key));
  const gone = (prevRows ?? []).map((r) => r.key).filter((k) => !keep.has(k));
  if (gone.length) await db.from("law_watch").delete().in("key", gone);
  let notified = 0;
  if (fresh.length) {
    const sw = await db.from("app_settings").select("value").eq("key", "kakao_enabled").maybeSingle();
    const today = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10);
    if (sw.data?.value === true && kakaoConfigured() && today >= KAKAO_POLICY_FROM) {
      const { data: admins } = await db.from("admins").select("user_id");
      const ids = (admins ?? []).map((a) => a.user_id);
      const { data: linked } = ids.length ? await db.from("kakao_links").select("user_id").in("user_id", ids) : { data: [] };
      for (const l of linked ?? []) {
        try {
          await sendMemo(db, l.user_id, alertText(fresh), "/admin");
          notified++;
          await recordAdminSend(db, l.user_id, "lawWatch", today);
        } catch (e) {
          if (e instanceof KakaoError && e.code === "TOKEN_EXPIRED") await recordResult(db, l.user_id, today, e);
        }
      }
    }
  }
  const summary = {
    ranAt: now,
    trigger,
    checked: rows.length,
    flagged: rows.filter((r) => ["changed", "amended", "upcoming", "missing"].includes(r.status)).length,
    errors,
    calls,
    ms: Date.now() - started,
    newlyFlagged: fresh.map((r) => r.key),
    notified
  };
  await db.from("law_watch_runs").insert({ ran_at: now, trigger, checked: summary.checked, flagged: summary.flagged, errors, calls, ms: summary.ms, notified, newly: summary.newlyFlagged });
  await db.from("law_watch_runs").delete().lt("ran_at", new Date(Date.now() - 366 * 864e5).toISOString());
  return summary;
}
async function lastLawWatchAt(db) {
  const { data } = await db.from("law_watch_runs").select("ran_at").order("ran_at", { ascending: false }).limit(1);
  return data?.[0]?.ran_at ? Date.parse(data[0].ran_at) : 0;
}

// supabase/functions/_shared/clockqr-core.ts
var STEP_SEC = 30;
var ACCEPT_STEPS = 10;
var ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
var CODE_RE = /^[23456789A-HJ-NP-Z]{8}$/;
var POSTER_RE = /^P[23456789A-HJ-NP-Z]{11}$/;
var stepAt = (ms) => Math.floor(ms / 1e3 / STEP_SEC);
var normalizeCode = (c) => String(c ?? "").trim().toUpperCase().slice(0, 16);
var isPosterToken = (c) => POSTER_RE.test(c);
var pick = (bytes, n) => Array.from(bytes.slice(0, n), (b) => ALPHABET[b % 32]).join("");
async function codeAt(secret, step) {
  const key2 = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key2, new TextEncoder().encode(`saram-clock:${step}`)));
  return pick(mac, 8);
}
function newSecret() {
  return Array.from(crypto.getRandomValues(new Uint8Array(32)), (b) => b.toString(16).padStart(2, "0")).join("");
}
function newPosterToken() {
  return `P${pick(crypto.getRandomValues(new Uint8Array(11)), 11)}`;
}
async function verifyCode(code, keys2, nowMs) {
  const c = normalizeCode(code);
  if (isPosterToken(c)) return c === keys2.poster_token ? "poster" : null;
  if (!CODE_RE.test(c)) return null;
  const now = stepAt(nowMs);
  for (let s = now + 1; s >= now - ACCEPT_STEPS; s--) if (await codeAt(keys2.secret, s) === c) return "screen";
  return null;
}
function clockUrl(siteUrl, code) {
  return `${siteUrl.replace(/\/$/, "")}/employee?qr=${encodeURIComponent(code)}`;
}

// supabase/functions/_shared/clockqr.ts
async function keysFor(db, workplaceId) {
  const read = async () => {
    const { data, error: error2 } = await db.from("clock_qr_keys").select("secret, poster_token, poster_issued_at").eq("workplace_id", workplaceId).maybeSingle();
    if (error2) throw error2;
    return data;
  };
  const have = await read();
  if (have) return have;
  const { error } = await db.from("clock_qr_keys").upsert({ workplace_id: workplaceId, secret: newSecret(), poster_token: newPosterToken() }, { onConflict: "workplace_id", ignoreDuplicates: true });
  if (error) throw error;
  const made = await read();
  if (!made) throw new Error("QR 비밀 값을 만들지 못했어요");
  return made;
}
async function ownerClockQr(db, workplaceId) {
  const k = await keysFor(db, workplaceId);
  const now = Date.now();
  const code = await codeAt(k.secret, stepAt(now));
  return {
    screen: { code, url: clockUrl(SITE_URL, code), refreshInSec: STEP_SEC - Math.floor(now / 1e3) % STEP_SEC, validMinutes: 5 },
    poster: { token: k.poster_token, url: clockUrl(SITE_URL, k.poster_token), issuedAt: k.poster_issued_at }
  };
}
async function reissuePoster(db, workplaceId) {
  await keysFor(db, workplaceId);
  const { error } = await db.from("clock_qr_keys").update({ poster_token: newPosterToken(), poster_issued_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("workplace_id", workplaceId);
  if (error) throw error;
  return ownerClockQr(db, workplaceId);
}
async function verifyClockQr(db, workplaceId, code) {
  if (code == null || code === "") return null;
  return verifyCode(code, await keysFor(db, workplaceId), Date.now());
}

// supabase/functions/_shared/calfeed-core.ts
function newFeedToken() {
  const b = crypto.getRandomValues(new Uint8Array(32));
  let bin = "";
  for (const x of b) bin += String.fromCharCode(x);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function feedLinks(projectUrl2, token) {
  const https = `${projectUrl2.replace(/\/+$/, "")}/functions/v1/public-api/calendar/${token}.ics`;
  const webcal = https.replace(/^https:/, "webcal:");
  return { https, webcal, google: `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(webcal)}` };
}

// supabase/functions/_shared/calfeed.ts
var projectUrl = () => Deno.env.get("SUPABASE_URL");
function status(row) {
  if (!row) return { connected: false, links: null, createdAt: null, lastFetchedAt: null };
  return { connected: true, links: feedLinks(projectUrl(), row.token), createdAt: row.created_at, lastFetchedAt: row.last_fetched_at };
}
async function readFeed(workplaceId) {
  const { data, error } = await serviceClient().from("calendar_feeds").select("workplace_id, token, created_at, last_fetched_at").eq("workplace_id", workplaceId).maybeSingle();
  if (error) throw error;
  return data ?? null;
}
async function feedStatus(workplaceId) {
  return status(await readFeed(workplaceId));
}
async function feedAction(workplaceId, userId, action) {
  const db = serviceClient();
  if (action === "delete") {
    const { error: error2 } = await db.from("calendar_feeds").delete().eq("workplace_id", workplaceId);
    if (error2) throw error2;
    return status(null);
  }
  if (action !== "create" && action !== "rotate") throw bad("action은 'create' · 'rotate' · 'delete' 중 하나예요");
  const existing = await readFeed(workplaceId);
  if (existing && action === "create") return status(existing);
  const row = { workplace_id: workplaceId, token: newFeedToken(), created_by: userId, created_at: (/* @__PURE__ */ new Date()).toISOString(), last_fetched_at: null };
  const { error } = await db.from("calendar_feeds").upsert(row, { onConflict: "workplace_id" });
  if (error) throw error;
  return status(row);
}

// supabase/functions/_shared/eventalerts-core.ts
var EVENT_ALERT_POLICY_FROM = "2026-11-15";
var EVENT_ALERT_DAYS = [3, 1];
function parseRegion(v) {
  if (!v || typeof v !== "object") return null;
  const r = v;
  const s = (x, max) => typeof x === "string" ? x.trim().slice(0, max) : "";
  if (typeof r.sido !== "string" || !/^\d{2}$/.test(r.sido)) return null;
  const sigungu = r.sigungu == null || r.sigungu === "" ? null : r.sigungu;
  if (sigungu !== null && (typeof sigungu !== "string" || !/^\d{3}$/.test(sigungu))) return null;
  return { sido: r.sido, sidoName: s(r.sidoName, 20), sigungu, sigunguName: sigungu ? s(r.sigunguName, 30) || null : null };
}

// supabase/functions/_shared/eventalerts.ts
var toRegion = (r) => ({ sido: r.sido, sidoName: r.sido_name, sigungu: r.sigungu, sigunguName: r.sigungu ? r.sigungu_name || null : null });
var available = () => dataGoKrConfigured() && kstToday() >= EVENT_ALERT_POLICY_FROM;
function status2(row) {
  return { on: !!row, region: row ? toRegion(row) : null, available: available(), policyFrom: EVENT_ALERT_POLICY_FROM, days: EVENT_ALERT_DAYS };
}
async function readRow(workplaceId) {
  const { data, error } = await serviceClient().from("event_alerts").select("workplace_id, sido, sido_name, sigungu, sigungu_name").eq("workplace_id", workplaceId).maybeSingle();
  if (error) throw error;
  return data ?? null;
}
async function eventAlertStatus(workplaceId) {
  return status2(await readRow(workplaceId));
}
async function eventAlertAction(workplaceId, userId, body) {
  const db = serviceClient();
  if (body.action === "off") {
    const { error: error2 } = await db.from("event_alerts").delete().eq("workplace_id", workplaceId);
    if (error2) throw error2;
    return status2(null);
  }
  if (body.action !== "on") throw bad("action은 'on' · 'off' 중 하나예요");
  if (!available()) throw forbidden(dataGoKrConfigured() ? `행사 알림은 ${EVENT_ALERT_POLICY_FROM}부터 켤 수 있어요` : "지금은 행사 알림을 켤 수 없어요");
  const region = parseRegion(body.region);
  if (!region) throw bad("지역(시·도 코드 2자리, 시·군·구 코드 3자리)을 확인해 주세요");
  const row = {
    workplace_id: workplaceId,
    sido: region.sido,
    sido_name: region.sidoName,
    sigungu: region.sigungu,
    sigungu_name: region.sigunguName ?? "",
    updated_by: userId,
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  };
  const { error } = await db.from("event_alerts").upsert(row, { onConflict: "workplace_id" });
  if (error) throw error;
  return status2(row);
}

// supabase/functions/api/handler.ts
var iso = (v, name) => {
  if (!engine.isISODate(v)) throw bad(`${name}은(는) YYYY-MM-DD 형식이어야 해요`);
  return v;
};
var hhmm = (v, name) => {
  if (!engine.isHHMM(v)) throw bad(`${name}은(는) HH:MM 형식이어야 해요`);
  return v;
};
var ym = (v) => {
  if (typeof v !== "string" || !/^\d{4}-(0[1-9]|1[0-2])$/.test(v)) throw bad("month는 YYYY-MM 형식이어야 해요");
  return v;
};
var fmtMD2 = (d) => engine.fmtMD(d);
function schedule(v) {
  if (!Array.isArray(v) || v.length !== 7) throw bad("schedule은 월~일 7칸 배열이어야 해요");
  return v.map((d, i) => {
    if (d === null) return null;
    const o = d;
    const breakMin = int(o.breakMin ?? 0, `schedule[${i}].breakMin`, 0, 600);
    return { start: hhmm(o.start, `schedule[${i}].start`), end: hhmm(o.end, `schedule[${i}].end`), breakMin };
  });
}
async function ownerCtx(db, user) {
  const wp = await ownerWorkplace(db, user.id);
  if (!wp) throw notFound("사업장이 없어요. 먼저 사업장을 만들거나 POST /owner/seed-demo로 가상 시드를 넣으세요");
  const today = kstToday();
  const { rows, state } = await loadWorkplace(db, wp.id, today);
  return { wp, rows, state, base: wp.base_date_override ?? today, today };
}
function empOf(state, id) {
  const e = state.employees.find((x) => x.id === id);
  if (!e) throw notFound("직원을 찾을 수 없어요");
  return e;
}
async function notifyEmployee(db, wpId, e, kind, textMsg, link = "/employee") {
  if (e.account !== "joined") return;
  await pushNotification(db, { workplace_id: wpId, recipient: "employee", employee_id: e.id, kind, text: textMsg, link });
}
async function me(db, user) {
  const [wp, emps, firms, adm, terms] = await Promise.all([
    ownerWorkplace(db, user.id),
    must(db.from("employees").select("id, alias, workplace_id, account_status").eq("user_id", user.id).eq("account_status", "joined")),
    must(db.from("firm_members").select("firm_id").eq("user_id", user.id)),
    must(db.from("admins").select("user_id").eq("user_id", user.id)),
    must(db.from("terms_consents").select("terms_version").eq("user_id", user.id).order("terms_version", { ascending: false }).limit(1))
  ]);
  return {
    userId: user.id,
    /** 동의한 가장 최근 이용약관 판(시행일). 없으면 null → 화면이 동의를 받는다 (마이그레이션 17) */
    termsVersion: terms[0]?.terms_version ?? null,
    roles: {
      owner: wp ? { workplaceId: wp.id, name: wp.name, scale: wp.scale } : null,
      employee: emps.map((e) => ({ employeeId: e.id, alias: e.alias, workplaceId: e.workplace_id })),
      firm: firms.map((f) => f.firm_id),
      admin: adm.length > 0
    }
  };
}
async function deleteAccount(db, user, body) {
  if (body.confirm !== "탈퇴") throw bad('확인 문구가 필요해요 ({"confirm": "탈퇴"})');
  const asUser = userClient(user.token);
  const { error: wpError } = await asUser.rpc("delete_my_workplace");
  if (wpError) throw wpError;
  const links = await must(db.from("employees").select("id").eq("user_id", user.id).eq("account_status", "joined"));
  for (const link of links) {
    const { error: error2 } = await asUser.rpc("leave_employee_app", { p_employee_id: link.id });
    if (error2) throw error2;
  }
  const { error } = await db.auth.admin.deleteUser(user.id);
  if (error) throw error;
  return { deleted: true, workplaceDeleted: true, employeeLinksRemoved: links.length };
}
async function seedDemo(db, user, body) {
  const existing = await ownerWorkplace(db, user.id);
  if (existing && body.replace !== true) throw conflict('이미 사업장이 있어요. 지우고 다시 넣으려면 {"replace": true}를 보내세요 (모든 데이터가 지워져요)');
  if (existing) {
    const { error } = await userClient(user.token).rpc("delete_my_workplace");
    if (error) throw error;
  }
  const base = body.baseDate ? iso(body.baseDate, "baseDate") : kstToday();
  const seed = engine.createSeed(base);
  const plan = stateToInsertPlan(seed, user.id, () => crypto.randomUUID());
  plan.workplace.partner_firm_id = (await must(db.from("firms").select("id").order("created_at").limit(1)))[0]?.id ?? null;
  await must(db.from("workplaces").insert(plan.workplace));
  try {
    for (const t of INSERT_ORDER) {
      const rows = plan.rows[t];
      if (rows?.length) await must(db.from(t).insert(rows));
    }
  } catch (e) {
    await userClient(user.token).rpc("delete_my_workplace");
    throw e;
  }
  return { workplaceId: plan.workplace.id, baseDate: base, employees: plan.rows.employees?.length ?? 0, note: "가상 시드: 카페 샘터(가상), 직원 A·B·C. 직원 계정은 초대 링크(create_invite)로 연결하세요" };
}
async function home(state, base) {
  const todos = engine.computeTodos(state, base);
  const month = engine.monthOf(base);
  const active = state.employees.filter((e) => !e.resignDate || e.resignDate >= base);
  const lines = engine.draftLines(state, month);
  let employer = 0;
  for (const e of active) {
    const t = engine.employeeInsurance(state, e, base).totals.employer;
    employer = t === null || employer === null ? null : employer + t;
  }
  const deadlines = engine.computeDeadlines(state, base);
  return {
    base,
    todos,
    areaCounts: engine.areaCounts(todos),
    risk: engine.evaluateRisk(state, base),
    month: {
      month,
      grossEstimate: lines.reduce((s, l) => s + l.gross, 0),
      employerInsurance: employer,
      employerInsuranceNote: employer === null ? "일부 금액은 기준 없음" : "예상 금액",
      severanceAccrual: active.reduce((s, e) => s + engine.estimateSeverance(state, e, base).monthlyAccrual, 0),
      nextPayday: deadlines.find((d) => d.type === "payday" && d.date >= base) ?? null
    },
    today: active.map((e) => ({ employeeId: e.id, alias: e.alias, plan: engine.dayPlan(state, e, base), record: state.attendance.find((a) => a.employeeId === e.id && a.date === base) ?? null }))
  };
}
async function confirmPayroll(db, ctx, body) {
  const month = ym(body.month);
  const { state, wp } = ctx;
  const cur = engine.payrollLines(state, month);
  if (cur.confirmed) throw conflict("이미 확정한 급여예요. 바꾸려면 /owner/payroll/edit로 수정 이력을 남기세요");
  const pending = engine.pendingAttendanceIn(state, month);
  if (pending.length && body.allowPending !== true) {
    throw conflict('확인 대기 근무가 남아 있어요. 그대로 확정하려면 {"allowPending": true}를 보내세요 (그 날은 예정 시간으로 계산)');
  }
  const snap = engine.draftLines(state, month);
  if (!snap.length) throw bad("이 기간에 근무한 직원이 없어요");
  let pm = (await must(db.from("payroll_months").select("*").eq("workplace_id", wp.id).eq("month", month)))[0];
  if (!pm) pm = await must(db.from("payroll_months").insert({ workplace_id: wp.id, month, status: "draft", scale_confirmed: wp.scale }).select("*").single());
  const updated = await must(
    db.from("payroll_months").update({ status: "confirmed", confirmed_at: (/* @__PURE__ */ new Date()).toISOString(), confirmed_with_pending: pending.map((a) => a.date), revision: 1, scale_confirmed: pm.scale_confirmed ?? wp.scale }).eq("id", pm.id).eq("status", "draft").select("id")
  );
  if (!updated.length) throw conflict("이미 확정한 급여예요");
  await must(db.from("payroll_lines").insert(snap.map((l) => ({ payroll_id: pm.id, workplace_id: wp.id, employee_id: l.employeeId, revision: 1, line: l, gross: l.gross, deduction_total: l.deductionTotal, net: l.net, net_complete: l.netComplete }))));
  const deliveries = snap.map((l) => {
    const e = empOf(state, l.employeeId);
    return { payroll_id: pm.id, workplace_id: wp.id, employee_id: e.id, revision: 1, method: e.account === "joined" ? "app" : "print" };
  });
  await must(db.from("statement_deliveries").insert(deliveries));
  for (const l of snap) await notifyEmployee(db, wp.id, empOf(state, l.employeeId), "statement", `${month.replace("-", "년 ")}월분 임금명세서가 도착했어요`, "/employee/pay");
  return { month, payrollId: pm.id, confirmed: true, lines: snap.length, gross: snap.reduce((s, l) => s + l.gross, 0), confirmedWithPending: pending.map((a) => a.date), statements: deliveries.map((d) => ({ employeeId: d.employee_id, method: d.method })) };
}
async function editPayroll(db, ctx, body) {
  const month = ym(body.month);
  const employeeId = uuid(body.employeeId, "employeeId");
  const kind = oneOf(body.kind, "kind", ["adjust", "incomeTax", "localTax"]);
  const amount = int(body.amount, "amount", -1e8, 1e8);
  const reason = str(body.reason, "수정 사유", 200);
  if (/벌금|파손|지각비/.test(String(body.label ?? "") + reason) && amount < 0) throw bad("지각 벌금·파손 비용은 공제할 수 없어요 (근로기준법 제20조·제43조)");
  const { state, wp } = ctx;
  const p = state.payrolls.find((x) => x.month === month);
  if (!p || p.status !== "confirmed") throw bad("확정한 급여만 수정 이력으로 고칠 수 있어요 (초안은 payroll_manual에 입력)");
  const old = p.confirmedLines?.find((l) => l.employeeId === employeeId);
  if (!old) throw notFound("이 급여월에 해당 직원의 줄이 없어요");
  const line = structuredClone(old);
  let before = "";
  let after = "";
  if (kind === "adjust") {
    const label = str(body.label, "항목 이름", 40);
    line.items.push({ code: "adjust", label, amount, formula: `확정 후 수정 · ${reason}`, basis: [] });
    before = "—";
    after = `${label} ${amount.toLocaleString("ko-KR")}원`;
  } else {
    if (amount < 0) throw bad("세금은 0 이상이어야 해요");
    const d = line.deductions.find((x) => x.code === kind);
    if (!d) throw bad("공제 항목을 찾을 수 없어요");
    before = d.amount === null ? "미정" : String(d.amount);
    d.amount = amount;
    d.source = "manual";
    d.note = "확정 후 사장님 입력";
    after = String(amount);
  }
  line.gross = line.items.reduce((s, i) => s + i.amount, 0);
  line.deductionTotal = line.deductions.reduce((s, d) => s + (d.amount ?? 0), 0);
  line.net = line.gross - line.deductionTotal;
  line.netComplete = line.deductions.every((d) => d.amount !== null);
  const pm = await must(db.from("payroll_months").select("*").eq("workplace_id", wp.id).eq("month", month).single());
  const revision = pm.revision + 1;
  await must(db.from("payroll_months").update({ revision }).eq("id", pm.id).eq("revision", pm.revision).select("id"));
  await must(db.from("payroll_lines").insert({ payroll_id: pm.id, workplace_id: wp.id, employee_id: employeeId, revision, line, gross: line.gross, deduction_total: line.deductionTotal, net: line.net, net_complete: line.netComplete }));
  await must(db.from("payroll_edits").insert({ payroll_id: pm.id, workplace_id: wp.id, employee_id: employeeId, field: kind === "adjust" ? "조정 항목 추가" : kind === "incomeTax" ? "소득세" : "지방소득세", before_value: before, after_value: after, reason }));
  const e = empOf(state, employeeId);
  await must(db.from("statement_deliveries").insert({ payroll_id: pm.id, workplace_id: wp.id, employee_id: employeeId, revision, method: e.account === "joined" ? "app" : "print" }));
  await notifyEmployee(db, wp.id, e, "statement", `${month}분 임금명세서가 수정됐어요 · 사유: ${reason}`, "/employee/pay");
  return { month, employeeId, revision, line };
}
async function addCondition(db, ctx, body) {
  const { state, wp } = ctx;
  const e = empOf(state, uuid(body.employeeId, "employeeId"));
  const effectiveFrom = iso(body.effectiveFrom, "effectiveFrom");
  if (effectiveFrom < e.hireDate) throw bad("입사일보다 이른 적용일은 고를 수 없어요");
  const hourlyWage = int(body.hourlyWage, "hourlyWage", 1, 1e6);
  const variable = body.variable === true;
  const sched = variable ? [null, null, null, null, null, null, null] : schedule(body.schedule);
  if (!variable && !sched.some(Boolean)) throw bad("근무 요일을 하나 이상 넣거나 variable=true로 보내세요");
  const variableWeeklyHours = variable ? Number(body.variableWeeklyHours) : null;
  if (variable && !(variableWeeklyHours > 0)) throw bad("매주 달라요는 variableWeeklyHours(주 평균 예상 시간)가 필요해요");
  const reason = str(body.reason, "변경 사유", 100);
  const row = await must(db.from("work_conditions").insert({
    workplace_id: wp.id,
    employee_id: e.id,
    effective_from: effectiveFrom,
    hourly_wage: hourlyWage,
    schedule: sched,
    variable,
    variable_weekly_hours: variableWeeklyHours,
    weekly_holiday_day: int(body.weeklyHolidayDay ?? 6, "weeklyHolidayDay", 0, 6),
    job: str(body.job, "하는 일", 60, false),
    meal_allowance: int(body.mealAllowance ?? 0, "mealAllowance", 0, 1e7),
    break_waiver_requested: body.breakWaiverRequested === true,
    reason
  }).select("*").single());
  await notifyEmployee(db, wp.id, e, "conditionRecheck", `근로조건이 ${effectiveFrom.replaceAll("-", ".")}부터 바뀌어요. 확인해 주세요.`, "/employee/join");
  const touchesConfirmed = state.payrolls.some((p) => p.status === "confirmed" && p.confirmedLines?.some((l) => l.employeeId === e.id && l.period.to >= effectiveFrom));
  return {
    condition: row,
    minimumWage: engine.checkMinimumWage(hourlyWage, effectiveFrom),
    notes: [
      "변경 계약서(E1) 할 일이 서류 체크리스트에 생겨요",
      ...touchesConfirmed ? ["적용일이 이미 확정한 급여 기간에 걸쳐요. 확정분은 바뀌지 않아요 (필요하면 /owner/payroll/edit)"] : []
    ]
  };
}
async function scheduleOverride(db, ctx, body) {
  const { state, wp } = ctx;
  const e = empOf(state, uuid(body.employeeId, "employeeId"));
  const date = iso(body.date, "date");
  if (date < e.hireDate || e.resignDate && date > e.resignDate) throw bad("재직 기간이 아닌 날이에요");
  const kind = oneOf(body.kind, "kind", ["change", "extra", "absent", "leave", "sub", "reset"]);
  const memo = str(body.memo, "memo", 100, false);
  const plan = engine.dayPlan(state, e, date);
  if (kind === "leave" && engine.isUnder5(wp.scale)) throw bad("1~4명 사업장은 연차 규정이 적용되지 않아요");
  if ((kind === "absent" || kind === "sub") && !plan.shift) throw bad("그날 예정 근무가 없어요");
  await must(db.from("shift_overrides").delete().eq("employee_id", e.id).eq("date", date).neq("kind", "subIn"));
  const base = { workplace_id: wp.id, employee_id: e.id, date, memo };
  if (kind === "change" || kind === "extra") {
    await must(db.from("shift_overrides").insert({ ...base, kind, start_time: hhmm(body.start, "start"), end_time: hhmm(body.end, "end"), break_min: int(body.breakMin ?? 0, "breakMin", 0, 600) }));
  } else if (kind === "absent" || kind === "leave") {
    await must(db.from("shift_overrides").insert({ ...base, kind }));
  } else if (kind === "sub") {
    const to = empOf(state, uuid(body.substituteEmployeeId, "substituteEmployeeId"));
    if (to.id === e.id) throw bad("같은 직원으로는 대타를 지정할 수 없어요");
    const sub = await must(db.from("substitutions").insert({ workplace_id: wp.id, date, from_employee_id: e.id, to_employee_id: to.id, mode: "owner", status: "approved", memo, decided_at: (/* @__PURE__ */ new Date()).toISOString() }).select("id").single());
    await must(db.from("shift_overrides").insert([
      { ...base, kind: "subOut", substitution_id: sub.id },
      { ...base, employee_id: to.id, kind: "subIn", start_time: plan.shift.start, end_time: plan.shift.end, break_min: plan.shift.breakMin, substitution_id: sub.id }
    ]));
    await notifyEmployee(db, wp.id, to, "schedule", `${fmtMD2(date)} ${plan.shift.start}–${plan.shift.end} 대타 근무가 잡혔어요`, "/employee/schedule");
  }
  await notifyEmployee(db, wp.id, e, "schedule", `${fmtMD2(date)} 일정이 바뀌었어요`, "/employee/schedule");
  const after = await loadWorkplace(db, wp.id, ctx.today);
  return { date, employeeId: e.id, plan: engine.dayPlan(after.state, empOf(after.state, e.id), date) };
}
async function attendanceDecide(db, ctx, body) {
  const { state, wp } = ctx;
  const rec = state.attendance.find((a) => a.id === uuid(body.recordId, "recordId"));
  if (!rec) throw notFound("출퇴근 기록을 찾을 수 없어요");
  const approval = oneOf(body.approval, "approval", ["actual", "planned"]);
  if (approval === "actual" && (!rec.original.clockIn || !rec.original.clockOut)) throw bad("출근·퇴근 시간이 모두 있어야 해요 — /owner/attendance/edit로 입력하세요");
  await must(db.from("attendance_records").update({ status: "confirmed", approval, confirmed_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", rec.id));
  await notifyEmployee(db, wp.id, empOf(state, rec.employeeId), "attendance", `${fmtMD2(rec.date)} 출퇴근 기록을 사장님이 ${approval === "actual" ? "기록 시간대로" : "예정 시간으로"} 확정했어요`, "/employee/schedule");
  return { recordId: rec.id, status: "confirmed", approval };
}
async function attendanceEdit(db, user, ctx, body) {
  const { state, wp } = ctx;
  const rec = state.attendance.find((a) => a.id === uuid(body.recordId, "recordId"));
  if (!rec) throw notFound("출퇴근 기록을 찾을 수 없어요");
  const clockIn = hhmm(body.clockIn, "clockIn");
  const clockOut = hhmm(body.clockOut, "clockOut");
  const reason = str(body.reason, "수정 사유", 200);
  const before = engine.currentTimes(rec, state.attendanceEdits);
  await must(db.from("attendance_edits").insert({ workplace_id: wp.id, record_id: rec.id, before_in: before.clockIn, before_out: before.clockOut, after_in: clockIn, after_out: clockOut, reason, by_user: user.id }));
  await must(db.from("attendance_records").update({ status: "confirmed", approval: "actual", confirmed_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", rec.id));
  await notifyEmployee(db, wp.id, empOf(state, rec.employeeId), "attendanceEdit", `${fmtMD2(rec.date)} 출퇴근 기록이 사장님에 의해 수정됐어요 · 사유: ${reason}`, "/employee/schedule");
  return { recordId: rec.id, before, after: { clockIn, clockOut }, original: rec.original };
}
async function attendanceManual(db, ctx, body) {
  const { state, wp } = ctx;
  const e = empOf(state, uuid(body.employeeId, "employeeId"));
  const date = iso(body.date, "date");
  const clockIn = hhmm(body.clockIn, "clockIn");
  const clockOut = hhmm(body.clockOut, "clockOut");
  const reason = str(body.reason, "사유", 200);
  if (state.attendance.some((a) => a.employeeId === e.id && a.date === date)) throw conflict("그날 기록이 이미 있어요 — /owner/attendance/edit로 수정하세요");
  const { data: recordNo, error } = await db.rpc("next_record_no", { p_workplace_id: wp.id, p_date: date });
  if (error) throw error;
  const rec = await must(db.from("attendance_records").insert({ workplace_id: wp.id, employee_id: e.id, record_no: recordNo, date, original_clock_in: clockIn, original_clock_out: clockOut, source: "owner", status: "confirmed", approval: "actual", reason, confirmed_at: (/* @__PURE__ */ new Date()).toISOString() }).select("*").single());
  await notifyEmployee(db, wp.id, e, "attendance", `${fmtMD2(date)} 출퇴근 기록을 사장님이 직접 남겼어요`, "/employee/schedule");
  return rec;
}
async function substitutionDecide(db, ctx, body) {
  const { state, wp } = ctx;
  const s = state.substitutions.find((x) => x.id === uuid(body.id, "id"));
  if (!s) throw notFound("대타 요청을 찾을 수 없어요");
  if (s.status !== "applied") throw conflict("승인 대기 상태가 아니에요");
  const approve = body.approve === true;
  const from = empOf(state, s.fromEmployeeId);
  const plan = engine.dayPlan(state, from, s.date);
  if (approve && !plan.shift) throw bad("그날 원래 직원의 예정 근무가 없어요");
  const done = await must(db.from("substitutions").update({ status: approve ? "approved" : "rejected", decided_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", s.id).eq("status", "applied").select("id"));
  if (!done.length) throw conflict("이미 처리했어요");
  if (approve && s.toEmployeeId) {
    await must(db.from("shift_overrides").delete().eq("employee_id", from.id).eq("date", s.date).neq("kind", "subIn"));
    await must(db.from("shift_overrides").insert([
      { workplace_id: wp.id, employee_id: from.id, date: s.date, kind: "subOut", memo: "대타 승인", substitution_id: s.id },
      { workplace_id: wp.id, employee_id: s.toEmployeeId, date: s.date, kind: "subIn", start_time: plan.shift.start, end_time: plan.shift.end, break_min: plan.shift.breakMin, memo: "대타 승인", substitution_id: s.id }
    ]));
  }
  for (const id of [s.fromEmployeeId, s.toEmployeeId]) {
    const e = id ? state.employees.find((x) => x.id === id) : void 0;
    if (e) await notifyEmployee(db, wp.id, e, "sub", `${fmtMD2(s.date)} 대타 ${approve ? "승인" : "거절"}됐어요`, "/employee/schedule");
  }
  return { id: s.id, status: approve ? "approved" : "rejected" };
}
async function leaveDecide(db, ctx, body) {
  const { state, wp } = ctx;
  const l = state.leaveRequests.find((x) => x.id === uuid(body.id, "id"));
  if (!l) throw notFound("연차 신청을 찾을 수 없어요");
  if (l.status !== "requested") throw conflict("이미 처리한 신청이에요");
  const approve = body.approve === true;
  const reason = approve ? "" : str(body.reason, "조정 사유", 200);
  await must(db.from("leave_requests").update({ status: approve ? "approved" : "adjust", adjust_reason: reason, decided_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", l.id).eq("status", "requested"));
  if (approve && !l.hours) {
    await must(db.from("shift_overrides").delete().eq("employee_id", l.employeeId).eq("date", l.date).neq("kind", "subIn"));
    await must(db.from("shift_overrides").insert({ workplace_id: wp.id, employee_id: l.employeeId, date: l.date, kind: "leave", memo: "연차 승인" }));
  }
  await notifyEmployee(db, wp.id, empOf(state, l.employeeId), "leave", `${fmtMD2(l.date)} 연차 ${approve ? "승인" : `조정 요청: ${reason}`}`, "/employee/leave");
  return {
    id: l.id,
    status: approve ? "approved" : "adjust",
    note: approve ? null : "시기 변경은 사업 운영에 막대한 지장이 있을 때만 가능해요 (근로기준법 제60조⑤ 단서, 2027.6.10부터 ⑥)"
  };
}
async function sendConsult(db, ctx, body) {
  const { state, wp, base } = ctx;
  if (body.consent !== true) throw bad("노무법인 제공 동의(consent: true)가 필요해요");
  const topic = str(body.topic, "상담 주제", 40);
  const question = str(body.question, "질문", 1e3, false);
  const shareItems = Array.isArray(body.shareItems) ? body.shareItems.map((x) => oneOf(x, "shareItems", ["memo", "workplace", "conditions", "attendance"])) : [];
  if (!shareItems.length) throw bad("보낼 항목을 하나 이상 고르세요");
  const employeeIds = Array.isArray(body.employeeIds) ? body.employeeIds.map((x) => empOf(state, uuid(x, "employeeIds")).id) : [];
  if ((shareItems.includes("conditions") || shareItems.includes("attendance")) && !employeeIds.length) throw bad("근로조건·출퇴근을 보내려면 직원을 고르세요");
  const pii = engine.detectPII(question);
  if (pii.length) throw bad(`질문에 ${pii.join(", ")}가 들어 있어 보낼 수 없어요`);
  const memo = shareItems.includes("memo") ? engine.buildMemo(state, question, engine.searchFaq(question)[0]?.faq ?? null, base) : "";
  const since = engine.addDays(base, -28);
  const snapshot = {
    workplace: shareItems.includes("workplace") ? { industry: wp.industry, scale: wp.scale } : void 0,
    conditions: shareItems.includes("conditions") ? employeeIds.map((id) => {
      const e = empOf(state, id);
      const c = engine.conditionAt(state.conditions, id, base);
      return { alias: e.alias, text: c ? `시급 ${c.hourlyWage.toLocaleString("ko-KR")}원 · 주 ${engine.weeklyHours(c).toFixed(1)}시간 · 입사 ${e.hireDate}${c.variable ? " · 매주 달라요" : ""}` : "근로조건 없음" };
    }) : void 0,
    attendance: shareItems.includes("attendance") ? employeeIds.map((id) => ({
      alias: empOf(state, id).alias,
      lines: state.attendance.filter((a) => a.employeeId === id && a.date >= since).map((a) => {
        const t = engine.currentTimes(a, state.attendanceEdits);
        return `${a.recordNo} ${a.date} ${t.clockIn ?? "—"}~${t.clockOut ?? "—"} ${a.status === "confirmed" ? "확정" : "확인 대기"}${state.attendanceEdits.some((x) => x.recordId === a.id) ? " (수정 이력 있음)" : ""}`;
      })
    })) : void 0
  };
  const firmId = wp.partner_firm_id ?? (await must(db.from("firms").select("id").order("created_at").limit(1)))[0]?.id ?? null;
  const row = await must(db.from("consult_requests").insert({ workplace_id: wp.id, firm_id: firmId, topic, question, memo, share_items: shareItems, employee_ids: employeeIds, snapshot, consent_at: (/* @__PURE__ */ new Date()).toISOString() }).select("id, status, created_at").single());
  return { ...row, sharedItems: shareItems, note: "협력 노무법인 요청함에 저장됐어요. 언제든 revoke_consult로 철회할 수 있어요" };
}
var INDUSTRY_KO = { food: "음식점·카페", retail: "소매", service: "기타 서비스업" };
var SCALE_KO = { "1-4": "1~4명", "5-9": "5~9명", "10+": "10명 이상" };
var corpusCache = null;
function aiCorpus(today) {
  if (corpusCache?.day !== today) {
    corpusCache = {
      day: today,
      docs: buildCorpus(engine.RULES_FILE.rules, (id) => engine.resolveRule(id, today), engine.FAQS)
    };
  }
  return corpusCache.docs;
}
var SELF_TEST_QUESTION = "주 15시간 일하는 아르바이트생에게 주휴수당을 줘야 하나요?";
var selfTestCache = null;
async function aiSelfTestAnswer(today) {
  if (selfTestCache && Date.now() - selfTestCache.at < 6e5) return selfTestCache.result;
  const started = Date.now();
  try {
    const a = await askGemini(SELF_TEST_QUESTION, { industry: "음식점·카페", scale: "1~4명" }, today, aiCorpus(today));
    const result = { ok: true, ms: Date.now() - started, model: lastGeminiAnswerModel(), question: SELF_TEST_QUESTION, status: a.status, text: a.text, citations: a.citations };
    selfTestCache = { at: Date.now(), result };
    return result;
  } catch (e) {
    return { ok: false, ms: Date.now() - started, question: SELF_TEST_QUESTION, error: e instanceof HttpError ? e.message : String(e), code: e instanceof HttpError ? e.detail : void 0 };
  }
}
async function consultAnswer(db, user, body) {
  const question = typeof body.question === "string" ? body.question.trim() : "";
  if (question.length < 2 || question.length > 500) throw new HttpError(422, "질문은 2~500자로 적어 주세요", { code: "INVALID_QUESTION" });
  const pii = engine.detectPII(question);
  if (pii.length) throw new HttpError(422, `개인정보로 보이는 내용(${pii.join(", ")})을 지우고 다시 물어 주세요`, { code: "PII_DETECTED" });
  const wp = await ownerWorkplace(db, user.id);
  if (!wp) throw notFound("사업장이 없어요. 먼저 사업장을 만들어 주세요");
  const today = kstToday();
  const provider = aiProvider(today);
  if (!provider) throw new HttpError(503, "AI 상담이 아직 연결되지 않았어요. 자주 묻는 질문이나 노무 전문가 상담을 이용해 주세요.", { code: "AI_NOT_CONFIGURED" });
  const { data: used, error } = await db.rpc("ai_take", { p_user: user.id, p_limit: AI_DAILY_LIMIT });
  if (error) throw error;
  if (used < 0) throw new HttpError(429, `오늘 AI 상담 ${AI_DAILY_LIMIT}회를 모두 썼어요. 내일 다시 이용하거나 노무 전문가 상담을 이용해 주세요.`, { code: "AI_DAILY_LIMIT" });
  const ctx = { industry: INDUSTRY_KO[wp.industry] ?? "기타", scale: SCALE_KO[wp.scale] ?? wp.scale };
  try {
    const answer = provider === "gemini" ? await askGemini(question, ctx, today, aiCorpus(today)) : await askClaude(question, ctx, today);
    return { ...answer, usedToday: used, dailyLimit: AI_DAILY_LIMIT };
  } catch (e) {
    await db.rpc("ai_refund", { p_user: user.id }).then(
      ({ error: refundError }) => refundError && console.warn("[ai] 이용 횟수 되돌리기 실패", refundError.message),
      () => void 0
    );
    throw e;
  }
}
async function kakaoRoutes(req, db, user, path, body) {
  const m = req.method;
  if (m === "GET" && path === "kakao") return json(req, await linkStatus(db, user.id));
  if (m === "POST" && path === "kakao/disconnect") {
    await must(db.from("kakao_links").delete().eq("user_id", user.id).select("user_id"));
    return json(req, { connected: false });
  }
  if (m !== "POST" || path !== "kakao/start" && path !== "kakao/test") return null;
  if (!await ownerWorkplace(db, user.id)) throw notFound("사업장이 없어요. 먼저 사업장을 만들어 주세요");
  if (!kakaoConfigured()) throw new HttpError(503, "카카오톡 알림이 아직 연결되지 않았어요. 지금은 앱 안 알림과 캘린더 파일을 이용해 주세요.", { code: "KAKAO_NOT_CONFIGURED" });
  if (kstToday() < KAKAO_POLICY_FROM)
    throw new HttpError(409, `카카오톡 알림은 개인정보 처리방침 변경 시행일(${KAKAO_POLICY_FROM})부터 연결할 수 있어요`, { code: "KAKAO_POLICY_PENDING" });
  if (path === "kakao/start") return json(req, { url: await authorizeUrl(user.id, safeReturn2(body.returnTo)) });
  try {
    await sendMemo(db, user.id, "[사람샘각] 카카오톡 알림 연결을 확인했어요. 처리할 노무 일이 있는 날 아침 9시에 이렇게 알려 드려요.");
    await recordResult(db, user.id, kstToday(), null);
    return json(req, { sent: true });
  } catch (e) {
    if (!(e instanceof KakaoError)) throw e;
    await recordResult(db, user.id, kstToday(), e);
    throw new HttpError(502, e.code === "TOKEN_EXPIRED" ? "카카오 연결이 만료됐어요. 다시 연결해 주세요" : "카카오톡으로 보내지 못했어요. 잠시 뒤 다시 시도해 주세요", { code: `KAKAO_${e.code}` });
  }
}
async function ownerRoutes(req, db, user, path, body, url) {
  const m = req.method;
  if (m === "POST" && path === "seed-demo") return json(req, await seedDemo(db, user, body), 201);
  if (m === "POST" && path === "consult/answer") return json(req, await consultAnswer(db, user, body));
  if (path === "kakao" || path.startsWith("kakao/")) {
    const r = await kakaoRoutes(req, db, user, path, body);
    if (r) return r;
    throw notFound(`없는 경로예요: owner/${path}`);
  }
  if (path === "calendar-feed") {
    const owned = await ownerWorkplace(db, user.id);
    if (!owned) throw notFound("사업장이 없어요. 먼저 사업장을 만들어 주세요");
    return json(req, m === "POST" ? await feedAction(owned.id, user.id, body.action) : await feedStatus(owned.id));
  }
  if (path === "event-alerts") {
    const owned = await ownerWorkplace(db, user.id);
    if (!owned) throw notFound("사업장이 없어요. 먼저 사업장을 만들어 주세요");
    return json(req, m === "POST" ? await eventAlertAction(owned.id, user.id, body) : await eventAlertStatus(owned.id));
  }
  const ctx = await ownerCtx(db, user);
  const { state, base, wp } = ctx;
  const date = url.searchParams.get("date") ? iso(url.searchParams.get("date"), "date") : base;
  if (m === "GET") {
    switch (path) {
      case "state":
        return json(req, {
          base,
          state,
          ids: { userId: user.id, workplaceId: wp.id, payrollIdByMonth: Object.fromEntries(ctx.rows.payroll_months.map((p) => [p.month, p.id])) }
        });
      case "home":
        return json(req, await home(state, date));
      case "checklist":
        return json(req, { base: date, rows: engine.computeChecklist(state, date) });
      case "deadlines":
        return json(req, { base: date, deadlines: engine.computeDeadlines(state, date) });
      case "deadlines.ics": {
        const items = engine.computeDeadlines(state, date).filter((d) => d.status !== "done");
        return text(req, engine.buildIcs(items), "text/calendar; charset=utf-8", { "Content-Disposition": `attachment; filename="labor-deadlines-${date}.ics"` });
      }
      case "payroll": {
        const month = url.searchParams.get("month") ? ym(url.searchParams.get("month")) : engine.monthOf(engine.addDays(`${engine.monthOf(base)}-01`, -1));
        const r = engine.payrollLines(state, month);
        return json(req, { month, period: engine.payrollPeriodFor(state.workplace, month), confirmed: r.confirmed, revision: r.payroll?.revision ?? 0, scale: r.payroll?.scaleConfirmed ?? wp.scale, pending: engine.pendingAttendanceIn(state, month), lines: r.lines });
      }
      case "insurance":
        return json(req, { base: date, employees: state.employees.filter((e) => !e.resignDate || e.resignDate >= engine.addDays(date, -60)).map((e) => ({ employeeId: e.id, alias: e.alias, method: e.insuranceMethod, ...engine.employeeInsurance(state, e, date) })) });
      case "severance": {
        const e = empOf(state, uuid(url.searchParams.get("employeeId"), "employeeId"));
        return json(req, { employeeId: e.id, ...engine.estimateSeverance(state, e, date) });
      }
      case "leave":
        return json(req, { base: date, employees: state.employees.map((e) => ({ employeeId: e.id, alias: e.alias, ...engine.leaveAccrual(state, e, date) })) });
      case "risk":
        return json(req, { base: date, ...engine.evaluateRisk(state, date) });
      case "foreign":
        return json(req, { base: date, employees: state.employees.filter((e) => e.isForeign).map((e) => ({ employeeId: e.id, alias: e.alias, signal: engine.foreignSignal(state, e, date) })) });
      case "clock-qr":
        return json(req, await ownerClockQr(db, wp.id));
    }
  }
  if (m === "POST") {
    switch (path) {
      case "clock-qr/poster":
        return json(req, await reissuePoster(db, wp.id));
      case "payroll/confirm":
        return json(req, await confirmPayroll(db, ctx, body));
      case "payroll/edit":
        return json(req, await editPayroll(db, ctx, body));
      case "conditions":
        return json(req, await addCondition(db, ctx, body), 201);
      case "schedule/override":
        return json(req, await scheduleOverride(db, ctx, body));
      case "attendance/decide":
        return json(req, await attendanceDecide(db, ctx, body));
      case "attendance/edit":
        return json(req, await attendanceEdit(db, user, ctx, body));
      case "attendance/manual":
        return json(req, await attendanceManual(db, ctx, body), 201);
      case "substitution/decide":
        return json(req, await substitutionDecide(db, ctx, body));
      case "leave/decide":
        return json(req, await leaveDecide(db, ctx, body));
      case "consult":
        return json(req, await sendConsult(db, ctx, body), 201);
    }
  }
  throw notFound(`없는 경로예요: ${m} /owner/${path}`);
}
async function adminRoutes(req, db, user, path) {
  if (req.method === "POST" && path === "law-watch/run") {
    const { error } = await userClient(user.token).rpc("admin_law_watch");
    if (error) throw forbidden("관리자(2단계 인증)만 실행할 수 있어요");
    if (!lawApiConfigured()) throw bad("법제처 인증키(LAW_API_OC)가 없어요");
    if (Date.now() - await lastLawWatchAt(db) < 10 * 6e4) throw conflict("10분 안에 이미 감지했어요. 잠시 뒤에 다시 실행해 주세요.");
    return json(req, await runLawWatch(db, "manual"));
  }
  throw notFound();
}
async function employeeCtx(db, user, employeeId) {
  let q = db.from("employees").select("id, workplace_id").eq("user_id", user.id).eq("account_status", "joined");
  if (employeeId) q = q.eq("id", uuid(employeeId, "employeeId"));
  const mine = await must(q);
  if (!mine.length) throw forbidden("가입한 직원 계정이 아니에요 (초대 링크로 accept_invite를 먼저 하세요)");
  const { wp } = { wp: await must(db.from("workplaces").select("*").eq("id", mine[0].workplace_id).single()) };
  const today = kstToday();
  const { state } = await loadWorkplace(db, wp.id, today);
  const e = empOf(state, mine[0].id);
  return { wp, state, e, base: wp.base_date_override ?? today, today };
}
function employeeView(state, e, base) {
  const own = (xs) => xs.filter((x) => x.employeeId === e.id);
  const week = Array.from({ length: 7 }, (_, i) => engine.addDays(base, i - ((/* @__PURE__ */ new Date(`${base}T00:00:00Z`)).getUTCDay() + 6) % 7));
  return {
    base,
    employee: { id: e.id, alias: e.alias, hireDate: e.hireDate, lang: state.settings.employeeLang[e.id] ?? "ko", locationConsent: e.locationConsent },
    workplace: { name: state.workplace.name, scale: state.workplace.scale, gpsEnabled: state.workplace.gpsEnabled, hourlyLeaveAllowed: state.workplace.hourlyLeaveAllowed },
    condition: engine.conditionAt(state.conditions, e.id, base),
    conditionHistory: state.conditions.filter((c) => c.employeeId === e.id),
    conditionAcks: e.conditionAcks,
    today: engine.dayPlan(state, e, base),
    week: week.map((d) => engine.dayPlan(state, e, d)),
    upcoming: Array.from({ length: 28 }, (_, i) => engine.dayPlan(state, e, engine.addDays(base, i))).filter((p) => p.shift || p.off),
    attendance: own(state.attendance).map((a) => ({ ...a, current: engine.currentTimes(a, state.attendanceEdits), edits: state.attendanceEdits.filter((x) => x.recordId === a.id) })),
    statements: own(state.statements).flatMap((s) => {
      const p = state.payrolls.find((x) => x.id === s.payrollId);
      const line = p?.confirmedLines?.find((l) => l.employeeId === e.id);
      return p && line ? [{ delivery: s, month: p.month, line }] : [];
    }),
    leave: { accrual: engine.leaveAccrual(state, e, base), requests: own(state.leaveRequests) },
    substitutions: state.substitutions.filter((s) => s.mode === "request" && (s.status === "open" || s.fromEmployeeId === e.id || s.toEmployeeId === e.id)).map((s) => ({ id: s.id, date: s.date, fromAlias: state.employees.find((x) => x.id === s.fromEmployeeId)?.alias ?? "", mine: s.fromEmployeeId === e.id, status: s.status })),
    notifications: state.notifications.filter((n) => n.to === e.id)
  };
}
function employeeState(state, e) {
  const own = (xs) => xs.filter((x) => x.employeeId === e.id);
  const subs = state.substitutions.filter(
    (s) => s.fromEmployeeId === e.id || s.toEmployeeId === e.id || s.mode === "request" && s.status === "open"
  );
  const others = new Set(subs.flatMap((s) => [s.fromEmployeeId, s.toEmployeeId]).filter((id) => !!id && id !== e.id));
  const stub = (x) => ({
    id: x.id,
    alias: x.alias,
    ageBand: "18-59",
    birthDate: null,
    startedBefore65: null,
    hireDate: x.hireDate,
    employmentType: "regular",
    contractEnd: null,
    probationEnd: null,
    foodHandler: false,
    isForeign: false,
    foreign: null,
    school: null,
    insuranceMethod: "self",
    registeredAt: x.registeredAt,
    onboarding: "existing-done",
    resignDate: x.resignDate,
    resignType: null,
    account: "none",
    invite: null,
    locationConsent: null,
    conditionAcks: [],
    bonusAnnual: 0,
    leaveAllowanceAnnual: 0,
    createdAt: x.createdAt
  });
  const myRecords = new Set(own(state.attendance).map((a) => a.id));
  const payrolls = state.payrolls.map((p) => ({ ...p, manual: [], confirmedLines: p.confirmedLines?.filter((l) => l.employeeId === e.id) ?? null })).filter((p) => p.confirmedLines?.length);
  return {
    schemaVersion: 1,
    workplace: state.workplace,
    employees: [{ ...e, invite: null }, ...state.employees.filter((x) => others.has(x.id)).map(stub)],
    conditions: own(state.conditions),
    overrides: own(state.overrides),
    attendance: own(state.attendance),
    attendanceEdits: state.attendanceEdits.filter((x) => myRecords.has(x.recordId)),
    substitutions: subs,
    leaveRequests: own(state.leaveRequests),
    payrolls,
    payrollEdits: own(state.payrollEdits),
    statements: own(state.statements),
    insuranceReports: [],
    insuranceNotices: [],
    docRecords: [],
    docRequests: [],
    customForms: [],
    deadlineActions: [],
    riskAnswers: [],
    offboarding: [],
    consults: [],
    guestConsults: [],
    reviewComments: [],
    notifications: state.notifications.filter((n) => n.to === e.id),
    busyDays: [],
    settings: { baseDateOverride: state.settings.baseDateOverride, kakaoBannerDismissed: true, employeeLang: { [e.id]: state.settings.employeeLang[e.id] ?? "ko" } },
    seq: 0
  };
}
async function clock(db, ctx, body) {
  const { wp, state, e, base } = ctx;
  const kind = oneOf(body.kind, "kind", ["in", "out"]);
  const qr = await verifyClockQr(db, wp.id, body.qr);
  const gps = qr ? "inside" : "outside";
  const allowClientTime = (await must(db.from("app_settings").select("value").eq("key", "client_clock_time_allowed")))[0]?.value === true;
  const time = body.time !== void 0 && allowClientTime ? hhmm(body.time, "time") : kstNowHHMM();
  const plan = engine.dayPlan(state, e, base);
  const existing = state.attendance.find((a) => a.employeeId === e.id && a.date === base);
  const tolerance = wp.late_tolerance_min;
  if (kind === "in") {
    if (existing) throw conflict("오늘 출근 기록이 이미 있어요");
    const { data: recordNo, error } = await db.rpc("next_record_no", { p_workplace_id: wp.id, p_date: base });
    if (error) throw error;
    const cls2 = gps === "inside" ? { status: "pending", reason: "퇴근 기록 전" } : engine.classifyClock(plan, time, null, tolerance, gps, "qr");
    const rec = await must(db.from("attendance_records").insert({ workplace_id: wp.id, employee_id: e.id, record_no: recordNo, date: base, original_clock_in: time, source: qr ? "qr" : "manual", gps, status: cls2.status, reason: cls2.reason }).select("*").single());
    if (cls2.status === "exception") await pushNotification(db, { workplace_id: wp.id, recipient: "owner", kind: "attendance", text: `${e.alias} ${fmtMD2(base)} 출근 확인 요청 · ${cls2.reason}`, link: `/owner/work?tab=attendance&record=${rec.id}` });
    return { receipt: { recordNo: rec.record_no, kind: "출근", time, gps, qr, status: rec.status, reason: rec.reason } };
  }
  if (!existing || !existing.original.clockIn) throw bad("출근 기록이 없어요");
  if (existing.original.clockOut) throw conflict("이미 퇴근 기록이 있어요");
  const g = existing.gps === "inside" && gps === "inside" ? "inside" : existing.gps === "denied" || gps === "denied" ? "denied" : "outside";
  const cls = engine.classifyClock(plan, existing.original.clockIn, time, tolerance, g, "qr");
  await must(db.from("attendance_records").update({ original_clock_out: time, gps: g, status: cls.status, reason: cls.reason, confirmed_at: cls.status === "confirmed" ? (/* @__PURE__ */ new Date()).toISOString() : null }).eq("id", existing.id));
  if (cls.status !== "confirmed") await pushNotification(db, { workplace_id: wp.id, recipient: "owner", kind: "attendance", text: `${e.alias} ${fmtMD2(base)} 출퇴근 확인 요청 · ${cls.reason}`, link: `/owner/work?tab=attendance&record=${existing.id}` });
  return { receipt: { recordNo: existing.recordNo, kind: "퇴근", time, gps: g, status: cls.status, reason: cls.status === "confirmed" ? cls.reason : `${cls.reason} — 사장님 확인 대기`, qr } };
}
async function employeeRoutes(req, db, user, path, body, url) {
  const ctx = await employeeCtx(db, user, body.employeeId ?? url.searchParams.get("employeeId"));
  if (req.method === "GET" && path === "me") return json(req, employeeView(ctx.state, ctx.e, ctx.base));
  if (req.method === "GET" && path === "state") return json(req, { base: ctx.base, employeeId: ctx.e.id, state: employeeState(ctx.state, ctx.e) });
  if (req.method === "POST" && path === "clock") return json(req, await clock(db, ctx, body), 201);
  throw notFound(`없는 경로예요: ${req.method} /employee/${path}`);
}
async function handler(req) {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders(req) });
  try {
    const path = subPath(req, "api");
    if (path === "health" || path === "") {
      const today = kstToday();
      const check = new URL(req.url).searchParams.get("check");
      const aiCheck = check === "ai" || check === "ai-answer" ? await checkGemini() : void 0;
      const aiSelfTest = check === "ai-answer" && aiCheck?.ok ? await aiSelfTestAnswer(today) : void 0;
      return json(req, {
        ok: true,
        function: "api",
        time: (/* @__PURE__ */ new Date()).toISOString(),
        kstToday: today,
        ai: aiConfigured(today),
        aiProvider: aiProvider(today),
        aiFrom: GEMINI_POLICY_FROM,
        ...aiCheck ? { aiCheck } : {},
        ...aiSelfTest ? { aiSelfTest } : {},
        kakao: kakaoConfigured(),
        kakaoFrom: KAKAO_POLICY_FROM,
        // ?check=kakao: 카카오 키 사전 점검 (가짜 코드로 토큰 요청 — 사용자 정보 없음)
        ...check === "kakao" ? { kakaoCheck: await checkKakaoKeys() } : {},
        // ?check=datagokr: 공공데이터 API 응답 확인 (공휴일·지역 행사, 사용자 정보 없음)
        ...check === "datagokr" ? { dataGoKr: await checkDataGoKr() } : {},
        // ?check=law: 법제처 OPEN API 호출 확인 (근로기준법 검색, 사용자 정보 없음)
        ...check === "law" ? { law: await checkLawApi() } : {}
      });
    }
    const user = await requireUser(req);
    const db = serviceClient();
    await ensureHolidays(db);
    const body = await readJson(req) ?? {};
    const url = new URL(req.url);
    const [area, ...rest] = path.split("/");
    if (path === "me") return json(req, await me(db, user));
    if (path === "account/delete" && req.method === "POST") return json(req, await deleteAccount(db, user, body));
    if (area === "owner") return await ownerRoutes(req, db, user, rest.join("/"), body, url);
    if (area === "admin") return await adminRoutes(req, db, user, rest.join("/"));
    if (area === "employee") return await employeeRoutes(req, db, user, rest.join("/"), body, url);
    throw notFound(`없는 경로예요: ${path}`);
  } catch (e) {
    return handleError(req, e);
  }
}
export {
  handler,
  setAnthropic,
  setCreateClient
};
