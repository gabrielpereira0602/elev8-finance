-- Open invites: email NULL means the invited person types their own e-mail when accepting.
ALTER TABLE invites MODIFY email VARCHAR(190) NULL;
