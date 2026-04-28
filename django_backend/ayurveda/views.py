
from django.http import JsonResponse
from django.views import View

class HomeView(View):
    def get(self, request):
        return JsonResponse({
            'message': 'Ayurveda Backend API',
            'status': 'running'
        })