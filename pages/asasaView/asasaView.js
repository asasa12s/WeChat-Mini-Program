Page({
    data: {
      subjects: [
        { name: "Math", icon: "∑", grad: "linear-gradient(135deg,#4F6EF7,#3B5BDB)", desc: "Algebra, Geometry, and Calculus." },
        { name: "Science", icon: "⚛", grad: "linear-gradient(135deg,#8B5CF6,#6D28D9)", desc: "Physics, Chemistry, and Biology." },
        { name: "English", icon: "✎", grad: "linear-gradient(135deg,#10B981,#047857)", desc: "Grammar and Literature." }
      ],
      quotes: [
        { title: "Focus", sub: "Quality over quantity.", grad: "linear-gradient(135deg,#4F6EF7,#8B5CF6)" },
        { title: "Consistency", sub: "Small steps every day.", grad: "linear-gradient(135deg,#10B981,#0E9F6E)" }
      ]
    },
    showSubject(e) {
      const subject = this.data.subjects[e.currentTarget.dataset.index];
      wx.showModal({ title: subject.name, content: subject.desc, showCancel: false });
    }
  });