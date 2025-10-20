import { randomUUID } from "node:crypto";

export class DatabaseMemory {

    #videos = new Map();

    list(search)
    {
        return Array.from(this.#videos.entries())
            .map((object) => {
                const uuid = object[0];
                const data = object[1];


                return {
                    uuid,
                    ...data
                }
            })
            .filter(video => {
                if(!search){
                    return true
               }
                return video.title.includes(search);
            });
    }

    show(uuid)
    {
        return this.#videos.get(uuid);
    }

    create(video)
    {
        const uuid = randomUUID();  

        this.#videos.set(uuid, video);

        return this.show(uuid);
    }

    update(id, video)
    {
        this.#videos.set(id, video);
    }

    delete(id)
    {
        this.#videos.delete(id);
    }

}