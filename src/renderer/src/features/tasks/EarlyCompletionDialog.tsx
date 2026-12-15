import { useEffect, useRef } from 'react'
import type { DayItem } from '../../../../shared/tasks'

export function EarlyCompletionDialog({ item, onCancel, onConfirm }: {
  item: DayItem; onCancel: () => void; onConfirm: (date: string) => void
}): React.JSX.Element {
  const dialog = useRef<HTMLDialogElement>(null)
  const task = item.kind === 'saved' ? item.occurrence : item
  const [year, month, day] = task.scheduledDate.split('-').map(Number)

  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])

  return <dialog ref={dialog} className="task-editor confirm-dialog" aria-labelledby="early-heading"
    aria-describedby="early-task early-effect" onCancel={onCancel}>
    <h2 id="early-heading">要提前完成这次任务吗？</h2>
    <p id="early-task" className="confirm-plan-title">{task.title}<br />
      <time dateTime={task.scheduledDate}>{year}年{month}月{day}日 {task.scheduledTime}</time>
    </p>
    <p id="early-effect">确认后，这次任务会直接计入执行日的「已完成」，到时不再提醒。其他安排不受影响。</p>
    <footer className="editor-actions">
      <button className="secondary" onClick={onCancel}>取消</button>
      <button className="primary" onClick={() => onConfirm(task.scheduledDate)}>确认提前完成</button>
    </footer>
  </dialog>
}
