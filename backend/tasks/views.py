from rest_framework.decorators import api_view
from rest_framework.response import Response
from types import SimpleNamespace
from .models import Task
from .serializers import TaskSerializer
from .scoring import score_tasks

@api_view(["POST"])
def analyze_tasks(request):
    try:
        task_list = []
        for item in request.data:
            obj = SimpleNamespace(
                title=item.get("title"),
                due_date=item.get("due_date"),
                estimated_hours=float(item.get("estimated_hours", 0)),
                importance=int(item.get("importance", 5)),
                dependencies=item.get("dependencies", [])
            )
            task_list.append(obj)

        results = score_tasks(task_list)
        return Response(results, status=200)

    except Exception as e:
        return Response({"error": str(e)}, status=400)


@api_view(["POST"])
def save_task(request):
    serializer = TaskSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)
    return Response(serializer.errors, status=400)


@api_view(["GET"])
def list_tasks(request):
    tasks = Task.objects.all().order_by("-id")
    serializer = TaskSerializer(tasks, many=True)
    return Response(serializer.data, status=200)


@api_view(["DELETE"])
def delete_task(request, task_id):
    try:
        task = Task.objects.get(id=task_id)
        task.delete()
        return Response({"message": "Deleted"}, status=200)
    except Task.DoesNotExist:
        return Response({"error": "Not found"}, status=404)
