from django.contrib import admin
from django.urls import path
from tasks.views import analyze_tasks, save_task, list_tasks, delete_task

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/tasks/analyze/', analyze_tasks),
    path('api/tasks/save/', save_task),
    path('api/tasks/list/', list_tasks),
    path('api/tasks/delete/<int:task_id>/', delete_task),
]
