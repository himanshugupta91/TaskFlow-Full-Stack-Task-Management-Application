package com.himanshu.tasks.mappers;

import com.himanshu.tasks.domain.dto.TaskDto;
import com.himanshu.tasks.domain.entities.Task;

public interface TaskMapper {

    Task fromDto(TaskDto taskDto);

    TaskDto toDto(Task task);


}

