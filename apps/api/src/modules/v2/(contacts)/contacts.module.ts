import { Module } from '@nestjs/common';
import { ContactSocialNetworksController } from './contact-social-networks';
import { ContactsController } from './contacts';

@Module({
	controllers: [ContactsController, ContactSocialNetworksController],
})
export class ContactsModule {}
