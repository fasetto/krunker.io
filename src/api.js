const WebSocket = require('ws');

class Api
{
    constructor()
    {
        this.socket = undefined;
    }

    connect()
    {
        this.socket = new WebSocket('wss://krunker_social.krunker.io/ws',
        {
            handshakeTimeout: 5000,
        });
    }

    disconnect()
    {
        if (!this.socket)
            return;

        if (this.socket.readyState === 1)
            this.socket.close();
        else if (this.socket.readyState === 0)
            this.socket.terminate();

        this.socket = undefined;
    }
}

module.exports = Api
