from django.contrib import admin
from django.urls import path, include
from assessment.views import DashboardView

urlpatterns = [
    # your React “home” shell
    path('', DashboardView.as_view(), name='dashboard'),

    # all of the DRF endpoints now live under /api/…
    path('api/', include('assessment.urls')),

    # the built‑in Django admin
    path('admin/', admin.site.urls),
]

