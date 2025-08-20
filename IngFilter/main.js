class Home {
    constructor() {
        this.filterNames = ["故事里的事那都不是事"];
    }

    init() {
        console.log("插件启动成功了！");
        // 加载页面时清除一次
        this.clearUsers();
        // 此后每两秒定时清除一次
        setInterval(() => this.clearUsers(), 2000);
    }

    clearUsers() {
        // 清除指定用户发的闪存
        document.querySelectorAll(".entry_a, .entry_b").forEach(element => {
            const authorLink = element.querySelector(".ing-author");
            if (!authorLink) return;

            const authorName = authorLink.textContent.trim();

            // 检查是否在屏蔽列表中
            if (this.filterNames.includes(authorName)) {
                element.remove();
                console.log(`已清除用户: ${authorName}`);
            }
        });

        // 清除指定用户对别人闪存的评论
        document.querySelectorAll(".feed_ing_comment_block a").forEach(element => {
            const currText = element.textContent;

            if (this.filterNames.includes(currText)) {
                element.parentElement.remove();
                const commentText = element.parentElement.querySelector("bdo span")?.textContent;
                console.log(`已清除${currText}用户的评论: ${commentText || "未知"}`);
            }
        });

        // 清除最新回应里的相关信息
        document.querySelectorAll(".ing_comment_body a").forEach(element => {
            const currText = element.textContent;

            if (this.filterNames.includes(currText)) {
                element.parentElement.remove();
                const commentText = element.parentElement.querySelector(".ing_comment_gray")?.textContent;
                console.log(`已清除最新回应里的记录: ${commentText || "未知"}`);
            }
        });

        // 清除今日星星排行榜和闪存明星
        document.querySelectorAll(".right_content_wrapper2 a").forEach(element => {
            const currText = element.textContent;

            if (this.filterNames.includes(currText)) {
                // 找到最近的父级容器并移除
                let parent = element.parentElement;
                while (parent && !parent.classList.contains("right_content_wrapper2")) {
                    parent = parent.parentElement;
                }
                if (parent) parent.remove();
                console.log(`已清除今日星星排行榜里的记录: ${currText}`);
            }
        });

        // 清除最热和最新幸运闪
        document.querySelectorAll(".ing_top_block a").forEach(element => {
            const currText = element.textContent;

            if (this.filterNames.includes(currText)) {
                element.parentElement.remove();
                console.log(`已清除今日最热里的记录: ${currText}`);
            }
        });
    }
}

// 初始化插件
const home = new Home();
home.init();