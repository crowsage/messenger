from django.shortcuts import render
from .models import User
from .serializers import UserSerializer
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response


# For Creating an account
# Routed: /api/users/register/
@api_view(["POST"])
@permission_classes([AllowAny])
def register(request):

    serializer = UserSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({"message": "User Created Successfully"}, status=201)
    else:
        return Response(serializer.errors, status=400)


# For Searching Users
# Routed: /api/users/search/
@api_view(["GET"])
@permission_classes([IsAuthenticated])
def search_users(request):
    query = request.GET.get("q", "").strip()

    if query:
        users = User.objects.filter(username__icontains=query)
    else:
        users = User.objects.none()

    serializer = UserSerializer(users, many=True)
    return Response(serializer.data)


# For User to get account details
# Routed: /api/users/me/
@api_view(["GET"])
@permission_classes([IsAuthenticated])
def me(request):

    user = request.user
    serializer = UserSerializer(user)
    return Response(serializer.data)


# TEMPORARY ENDPOINT FOR BENCHMARK

import time

from django.contrib.auth import get_user_model
from django.contrib.auth.hashers import make_password, check_password
from rest_framework.decorators import api_view
from rest_framework.response import Response


@api_view(["GET"])
def benchmark(request):
    password = "test-password-123"

    # Password hashing
    start = time.perf_counter()
    hashed = make_password(password)
    hash_time = time.perf_counter() - start

    # Password verification
    start = time.perf_counter()
    check_password(password, hashed)
    check_time = time.perf_counter() - start

    # Database query
    User = get_user_model()

    start = time.perf_counter()
    User.objects.first()
    db_time = time.perf_counter() - start

    return Response(
        {
            "hash_seconds": round(hash_time, 3),
            "check_seconds": round(check_time, 3),
            "db_seconds": round(db_time, 3),
        }
    )
