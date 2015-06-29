module.exports = function(grunt) {
grunt.initConfig({
  pkg: grunt.file.readJSON('package.json'),
  /*
  asciidoctor: {
    options: {},
    files: {
      'output/': ['*.asciidoc']
    },
  },
  */
  serve: {
    options: {
      serve: {
        path: '/home/ehue/Projets/comeon/git/comeon-wiki'
      }
    }
  }
});

grunt.loadNpmTasks('grunt-asciidoctor');
grunt.loadNpmTasks('grunt-serve');

}
