export const DAYS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'] as const
export const HOURS = ['07:00','08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00'] as const

export const SCHEDULE: Record<string, boolean[]> = {
  'Seg': [true,  true,  true,  true,  true,  true,  false, false, true,  true,  true,  true,  true,  true],
  'Ter': [false, true,  true,  true,  true,  true,  true,  false, true,  true,  true,  true,  true,  true],
  'Qua': [true,  true,  true,  true,  true,  true,  false, false, true,  true,  true,  true,  true,  true],
  'Qui': [true,  true,  true,  true,  true,  true,  false, false, true,  true,  true,  true,  true,  true],
  'Sex': [false, true,  true,  true,  true,  true,  true,  false, true,  true,  true,  true,  true,  true],
  'Sáb': [false, false, false, false, false, false, false, false, false, false, false, false, false, false],
}
