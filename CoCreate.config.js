module.exports = {
    "organizationId": "",
    "key": "",
    "host": "",
    "sources": [
        {
            "array": "files",
            "object": {
                "name": "index.html",
                "path": "/docs/fullscreen",
                "pathname": "/docs/fullscreen/index.html",
                "src": "{{./docs/index.html}}",
                "host": [
                    "*"
                ],
                "directory": "fullscreen",
                "content-type": "{{content-type}}",
                "public": "true"
            }
        }
    ]
};