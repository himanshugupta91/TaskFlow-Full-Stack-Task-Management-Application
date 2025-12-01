package com.himanshu.tasks.mappers;

import com.himanshu.tasks.domain.dto.TaskListDto;
import com.himanshu.tasks.domain.entities.TaskList;

public interface TaskListMapper {

    TaskList fromDto(TaskListDto taskListDto);

    TaskListDto toDto(TaskList taskList);
}
