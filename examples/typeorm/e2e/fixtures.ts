import { DataSource } from 'typeorm'

import { executeTruncate } from '../../../examples/helpers'
import { SubTaskEntity } from '../src/sub-task/sub-task.entity'
import { TagEntity } from '../src/tag/tag.entity'
import { TodoItemEntity } from '../src/todo-item/todo-item.entity'

const tables = ['todo_item', 'sub_task', 'tag']
export const truncate = async (dataSource: DataSource): Promise<void> => executeTruncate(dataSource, tables)

export const refresh = async (dataSource: DataSource): Promise<void> => {
  await truncate(dataSource)

  const todoRepo = dataSource.getRepository(TodoItemEntity)
  const subTaskRepo = dataSource.getRepository(SubTaskEntity)
  const tagsRepo = dataSource.getRepository(TagEntity)

  // Fixed dates, not ones relative to now: the date groupBy e2e must give the same groups on every day.
  // Wed 10 and Thu 11 Jan 2024 are two days in one month, one year, one Sunday-start MySQL week (%X-%V)
  // and one Postgres WW week (days 8-14). Noon UTC keeps each calendar day in any time zone within ±11h.
  const urgentTag = await tagsRepo.save({ name: 'Urgent', fakeDate: new Date('2024-01-10T12:00:00Z') })
  const otherTagDate = new Date('2024-01-11T12:00:00Z')
  const homeTag = await tagsRepo.save({ name: 'Home', fakeDate: otherTagDate })
  const workTag = await tagsRepo.save({ name: 'Work', fakeDate: otherTagDate })
  const questionTag = await tagsRepo.save({ name: 'Question', fakeDate: otherTagDate })
  const blockedTag = await tagsRepo.save({ name: 'Blocked', fakeDate: otherTagDate })

  const todoItems = await todoRepo.save([
    { title: 'Create Nest App', completed: true, priority: 0, tags: [urgentTag, homeTag] },
    { title: 'Create Entity', completed: false, priority: 1, tags: [urgentTag, workTag] },
    { title: 'Create Entity Service', completed: false, priority: 2, tags: [blockedTag, workTag] },
    { title: 'Add Todo Item Resolver', completed: false, priority: 3, tags: [blockedTag, homeTag] },
    {
      title: 'How to create item With Sub Tasks',
      completed: false,
      priority: 4,
      tags: [questionTag, blockedTag]
    }
  ])

  const subTasksEntities = todoItems.reduce(
    (subTasks, todo) => [
      ...subTasks,
      { completed: true, title: `${todo.title} - Sub Task 1`, todoItem: todo },
      { completed: false, title: `${todo.title} - Sub Task 2`, todoItem: todo },
      { completed: false, title: `${todo.title} - Sub Task 3`, todoItem: todo }
    ],
    [] as Partial<SubTaskEntity>[]
  )

  subTasksEntities.pop()

  await subTaskRepo.save(subTasksEntities)
}
