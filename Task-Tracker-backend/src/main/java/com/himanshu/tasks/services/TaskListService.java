package com.himanshu.tasks.services;

import com.himanshu.tasks.domain.entities.TaskList;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface TaskListService {

    List<TaskList> listTaskList();

    TaskList createTaskList(@RequestBody TaskList taskList);

    Optional<TaskList> getTaskList(UUID id);

    TaskList updateTaskList(UUID taskListId,TaskList taskList);

    void deleteTaskList(UUID taskListId);


}
