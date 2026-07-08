from rest_framework.views import exception_handler
from rest_framework.response import Response
from rest_framework import status


def custom_exception_handler(exc, context):
    response = exception_handler(exc, context)
    if response is None:
        return Response({'success': False, 'message': 'Unexpected server error.'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    detail = response.data
    if isinstance(detail, dict):
        message = detail.get('detail') or detail.get('message') or 'Request could not be processed.'
    else:
        message = 'Request could not be processed.'

    return Response({'success': False, 'message': message}, status=response.status_code)
