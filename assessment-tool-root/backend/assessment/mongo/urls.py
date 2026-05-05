from django.urls import path
from .views import MongoSubmissionsListView, MongoSyncView

urlpatterns = [
    path("submissions/", MongoSubmissionsListView.as_view(), name="mongo-submissions"),
    path("sync/", MongoSyncView.as_view(), name="mongo-sync"),
]
