{
  "title": "Вы добавлены в задачу: {task.title}",
  "description": "Вы назначены ответственным по задаче \"{task.title}\". Проверьте детали и начните выполнение.",
  "type": "tasks.notification.assigned",
  "category": "Задачи"
}

{
  "title": "Превышение бюджета по проекту: {project.title}",
  "description": "Расходы по проекту \"{project.title}\" превысили запланированный бюджет на {overageAmount} рублей. Проверьте смету и согласуйте дополнительные расходы.",
  "type": "finance.alert.budget_overrun",
  "category": "Финансы"
}

{
  "title": "Просроченная оплата от клиента: {client.name}",
  "description": "Клиент \"{client.name}\" не оплатил счет №{invoice.number} в течение 7 дней. Рассмотрите варианты связи для уточнения причин.",
  "type": "finance.reminder.overdue_payment",
  "category": "Финансы"
}

{
  "title": "Превышение бюджета этапа {stage.title}",
  "description": "Бюджет этапа \"{stage.title}\" превышен на {amount} рублей. Проверьте расходы.",
  "type": "finance.alert.budget_exceeded",
  "category": "Финансы"
}

{
  "title": "Неоплаченный счет: {invoice.title}",
  "description": "Счет \"{invoice.title}\" не был оплачен в срок. Срок оплаты истек {due_date}.",
  "type": "finance.reminder.unpaid_invoice",
  "category": "Финансы"
}

{
  "title": "Этап проекта завершается: {stage.title}",
  "description": "Этап \"{stage.title}\" проекта \"{project.title}\" завершается через 3 дня. Убедитесь, что все задачи выполнены.",
  "type": "projects.reminder.stage_closing",
  "category": "Проекты"
}

{
  "title": "Этап завершен: {stage.title}",
  "description": "Этап проекта \"{stage.title}\" завершен. Проверьте результаты и приступайте к следующему этапу.",
  "type": "projects.reminder.stage_completed",
  "category": "Проекты"
}

{
  "title": "Объект {object.title} перешел на новый этап: {stage.title}",
  "description": "Объект \"{object.title}\" перешел на этап \"{stage.title}\". Проверьте статус и подготовьте дальнейшие действия.",
  "type": "projects.notification.new_stage",
  "category": "Проекты"
}

{
  "title": "Просрочен проект: {project.title}",
  "description": "Проект \"{project.title}\" не завершен в установленный срок. Рассмотрите причины задержки и согласуйте корректировки.",
  "type": "projects.alert.overdue_project",
  "category": "Проекты"
}

{
  "title": "Доставка материалов завершена: {resource.name}",
  "description": "Материал \"{resource.name}\" был доставлен на объект \"{project.title}\". Проверьте соответствие доставленных объемов.",
  "type": "logistics.notification.delivery_completed",
  "category": "Логистика"
}

