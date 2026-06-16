import os
from django.apps import AppConfig
from django.db.models.signals import post_migrate

class AgencyConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'agency'

    def ready(self):
        post_migrate.connect(create_default_superuser, sender=self)

def create_default_superuser(sender, **kwargs):
    from django.contrib.auth import get_user_model
    
    if os.getenv('CREATE_ADMIN_ON_START', 'True') == 'True':
        User = get_user_model()
        username = os.getenv('ADMIN_USERNAME', 'ajay')
        password = os.getenv('ADMIN_PASSWORD', 'codestorm@123')
        
        if username and password:
            try:
                if not User.objects.filter(username=username).exists():
                    User.objects.create_superuser(
                        username=username, 
                        password=password, 
                        email='admin@codestorm.agency'
                    )
                    print(f"\n>>> Auto-created default superuser '{username}' successfully.")
                else:
                    # Update password in case env password changed
                    u = User.objects.get(username=username)
                    if not u.check_password(password):
                        u.set_password(password)
                        u.save()
                        print(f"\n>>> Default superuser '{username}' password updated.")
            except Exception as e:
                # Catch operational errors during initial migration steps
                pass
